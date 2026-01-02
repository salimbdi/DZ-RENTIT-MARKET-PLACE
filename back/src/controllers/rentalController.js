// team-project-PROJET_GL/back/src/controllers/rentalController.js

const { supabase } = require('../config/supabase');
const QRCode = require('qrcode');
const jwt = require('jsonwebtoken');
const { createNotification } = require('./notificationController');
const { User } = require('../models');

exports.createRentalRequest = async (req, res) => {
  try {
    const renterId = req.userId;
    const { product_id, start_date, end_date } = req.body;

    // check the product 
    const { data: product, error: productError } = await supabase
      .from('products')
      .select('*, owner_id')
      .eq('product_id', product_id)
      .single();

    if (productError || !product) {
      return res.status(404).json({
        success: false,
        message: 'product not found'
      });
    }

    if (product.owner_id === renterId) {
      return res.status(400).json({
        success: false,
        message: 'you cannot rent your own product'
      });
    }

    // check the availability in the calendar
    const startDate = new Date(start_date);
    const endDate = new Date(end_date);
    const dates = [];
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split('T')[0]);
    }

    const { data: conflictingDays } = await supabase
      .from('calendar_days')
      .select('date')
      .eq('product_id', product_id)
      .in('date', dates)
      .in('rental_status', ['ACTIVE', 'PENDING']);

    if (conflictingDays && conflictingDays.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'the dates are not available '
      });
    }

    // Generate UUID for rental id using Node.js built-in crypto
    const crypto = require('crypto');
    const rentalId = crypto.randomUUID();

    console.log('Creating rental with ID:', rentalId);
    console.log('Rental data:', {
      id: rentalId,
      product_id,
      renter_id: renterId,
      owner_id: product.owner_id,
      start_date,
      end_date,
      rental_status: 'PENDING'
    });

    const { data: rental, error: rentalError } = await supabase
      .from('rentals')
      .insert({
        id: rentalId, // Explicitly provide UUID
        product_id,
        renter_id: renterId,
        owner_id: product.owner_id,
        start_date,
        end_date,
        rental_status: 'PENDING'
      })
      .select()
      .single();

    if (rentalError) {
      console.error('❌ Rental creation error:', rentalError);
      console.error('Error details:', {
        message: rentalError.message,
        code: rentalError.code,
        details: rentalError.details,
        hint: rentalError.hint
      });
      throw rentalError;
    }

    if (!rental || !rental.id) {
      console.error('❌ Rental created but no data returned');
      throw new Error('Rental was created but no data was returned from database');
    }

    console.log('✅ Rental created successfully:', rental.id);

    // Ensure we have the rental ID
    const finalRentalId = rental.id || rentalId;
    
    if (!finalRentalId) {
      throw new Error('Rental ID is missing after creation');
    }

    const calendarEntries = dates.map(date => ({
      product_id,
      date,
      rental_status: 'PENDING',
      rental_id: finalRentalId
    }));

    const { error: calendarError } = await supabase.from('calendar_days').insert(calendarEntries);
    if (calendarError) {
      console.error('❌ Error inserting calendar entries:', calendarError);
      // Don't fail the request, but log the error
    }

    const { error: auditError } = await supabase.from('audit_logs').insert({
      actor_id: renterId,
      action: 'CREATE_RENTAL_REQUEST',
      data: { rental_id: finalRentalId, product_id },
      product_id,
      rental_id: finalRentalId
    });
    if (auditError) {
      console.error('❌ Error inserting audit log:', auditError);
      // Don't fail the request, but log the error
    }

    // Get renter info for notification
    const renter = await User.findByPk(renterId);
    const renterName = renter ? `${renter.firstName} ${renter.lastName}` : 'Someone';

    // Create notification for the owner
    try {
      await createNotification({
        userId: product.owner_id,
        type: 'rental_request',
        title: 'New Rental Request',
        message: `${renterName} has requested to rent "${product.title || 'your item'}" from ${new Date(start_date).toLocaleDateString()} to ${new Date(end_date).toLocaleDateString()}`,
        rentalId: finalRentalId,
        productId: product_id,
        metadata: {
          rentalId: finalRentalId,
          renterId: renterId,
          renterName: renterName,
          startDate: start_date,
          endDate: end_date
        }
      });
    } catch (notifError) {
      console.error('❌ Failed to create notification:', notifError);
      console.error('Notification error details:', {
        message: notifError.message,
        stack: notifError.stack,
        name: notifError.name,
      });
      // Don't fail the request if notification fails
    }

    // Ensure rental object has all required fields
    const rentalResponse = {
      id: finalRentalId,
      product_id: rental.product_id || product_id,
      renter_id: rental.renter_id || renterId,
      owner_id: rental.owner_id || product.owner_id,
      start_date: rental.start_date || start_date,
      end_date: rental.end_date || end_date,
      rental_status: rental.rental_status || 'PENDING',
      ...rental // Include any other fields from Supabase
    };

    res.status(201).json({
      success: true,
      message: 'rental request created successfully',
      data: { rental: rentalResponse }
    });
  } catch (error) {
    console.error('❌ Create rental request error:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
      name: error.name,
      code: error.code,
      details: error.details,
      hint: error.hint
    });
    res.status(500).json({
      success: false,
      message: 'failed to create rental request',
      error: error.message || 'Unknown error occurred',
      details: process.env.NODE_ENV === 'development' ? {
        code: error.code,
        details: error.details,
        hint: error.hint,
        stack: error.stack
      } : undefined
    });
  }
};

exports.acceptRentalRequest = async (req, res) => {
  try {
    const ownerId = req.userId;
    const { rental_id } = req.body;

    // التحقق من أن المستخدم هو المالك
    const { data: rental, error: rentalError } = await supabase
      .from('rentals')
      .select('*, product:products(*)')
      .eq('id', rental_id)
      .single();

    if (rentalError || !rental) {
      return res.status(404).json({
        success: false,
        message: 'rental request not found'
      });
    }

    if (rental.owner_id !== ownerId) {
      return res.status(403).json({
        success: false,
        message: 'you are not authorized to accept this request'
      });
    }

    if (rental.rental_status !== 'PENDING') {
      return res.status(400).json({
        success: false,
        message: 'this request has been processed previously'
      });
    }

    // update the rental status
    const { data: updatedRental, error: updateError } = await supabase
      .from('rentals')
      .update({
        rental_status: 'ACTIVE',
        updated_at: new Date().toISOString()
      })
      .eq('id', rental_id)
      .select()
      .single();

    if (updateError) throw updateError;

    // تحديث أيام التقويم
    await supabase
      .from('calendar_days')
      .update({ rental_status: 'ACTIVE' })
      .eq('rental_id', rental_id);

    // تحديث حالة المنتج - استخدام product_id
    await supabase
      .from('products')
      .update({ rental_status: 'ACTIVE' })
      .eq('product_id', rental.product_id); // استخدام product_id

    // Generate secure signed JWT token for QR Code
    const expiresAt = new Date(rental.end_date);
    expiresAt.setDate(expiresAt.getDate() + 7); // Grace period: 7 days after rental end

    const qrTokenPayload = {
      rental_id: rental_id,
      product_id: rental.product_id,
      renter_id: rental.renter_id,
      owner_id: ownerId,
      type: 'rental_return',
      generated_at: new Date().toISOString(),
      expires_at: expiresAt.toISOString()
    };

    // Sign the token with JWT
    const qrToken = jwt.sign(
      qrTokenPayload,
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: Math.floor((expiresAt.getTime() - Date.now()) / 1000) } // Expires in seconds
    );

    // Generate QR Code image with the signed token
    const qrCodeDataURL = await QRCode.toDataURL(qrToken, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      quality: 0.92,
      margin: 1
    });

    // Save QR Code data to rental record
    await supabase
      .from('rentals')
      .update({
        qr_code_data: qrCodeDataURL,
        qr_code_used: false
      })
      .eq('id', rental_id);

    // Also save to qr_codes table for tracking
    await supabase.from('qr_codes').insert({
      rental_id: rental_id,
      data: qrCodeDataURL,
      token: qrToken, // Store the token for validation
      rental_status: 'ACTIVE',
      expires_at: expiresAt.toISOString().split('T')[0]
    });

    // تسجيل في audit_logs
    await supabase.from('audit_logs').insert({
      actor_id: ownerId,
      action: 'ACCEPT_RENTAL_REQUEST',
      data: { rental_id: rental_id },
      product_id: rental.product_id,
      rental_id: rental_id
    });

    // Get owner info for notification
    const owner = await User.findByPk(ownerId);
    const ownerName = owner ? `${owner.firstName} ${owner.lastName}` : 'The owner';

    // Create notification for the renter
    try {
      await createNotification({
        userId: rental.renter_id,
        type: 'rental_accepted',
        title: 'Rental Request Accepted',
        message: `${ownerName} has accepted your rental request for "${rental.product?.title || 'the item'}"`,
        rentalId: rental_id,
        productId: rental.product_id,
        metadata: {
          rentalId: rental_id,
          ownerId: ownerId,
          ownerName: ownerName
        }
      });
    } catch (notifError) {
      console.error('❌ Failed to create notification:', notifError);
      console.error('Notification error details:', {
        message: notifError.message,
        stack: notifError.stack,
        name: notifError.name,
      });
    }

    res.status(200).json({
      success: true,
      message: 'rental request accepted successfully',
      data: {
        rental: updatedRental,
        qr_code: qrCodeDataURL,
        qr_token: qrToken, // Include token for frontend reference
        message: 'QR Code generated successfully! Show this code to the renter when they return the item.'
      }
    });
  } catch (error) {
    console.error('Accept rental error:', error);
    res.status(500).json({
      success: false,
      message: 'failed to accept rental request',
      error: error.message
    });
  }
};

exports.rejectRentalRequest = async (req, res) => {
  try {
    const ownerId = req.userId;
    const { rental_id } = req.body;

    const { data: rental } = await supabase
      .from('rentals')
      .select('*, product:products(*)')
      .eq('id', rental_id)
      .single();

    if (!rental || rental.owner_id !== ownerId) {
      return res.status(403).json({
        success: false,
        message: 'you are not authorized to reject this request'
      });
    }

    // update the rental status
    await supabase
      .from('rentals')
      .update({
        rental_status: 'CANCELLED',
        updated_at: new Date().toISOString()
      })
      .eq('id', rental_id);

    // update the calendar days
    await supabase
      .from('calendar_days')
      .delete()
      .eq('rental_id', rental_id);

    // تسجيل في audit_logs
    await supabase.from('audit_logs').insert({
      actor_id: ownerId,
      action: 'REJECT_RENTAL_REQUEST',
      data: { rental_id: rental_id },
      product_id: rental.product_id,
      rental_id: rental_id
    });

    // Get owner info for notification
    const owner = await User.findByPk(ownerId);
    const ownerName = owner ? `${owner.firstName} ${owner.lastName}` : 'The owner';

    // Create notification for the renter
    try {
      await createNotification({
        userId: rental.renter_id,
        type: 'rental_rejected',
        title: 'Rental Request Rejected',
        message: `${ownerName} has rejected your rental request for "${rental.product?.title || 'the item'}"`,
        rentalId: rental_id,
        productId: rental.product_id,
        metadata: {
          rentalId: rental_id,
          ownerId: ownerId,
          ownerName: ownerName
        }
      });
    } catch (notifError) {
      console.error('❌ Failed to create notification:', notifError);
      console.error('Notification error details:', {
        message: notifError.message,
        stack: notifError.stack,
        name: notifError.name,
      });
    }

    res.status(200).json({
      success: true,
      message: 'rental request rejected successfully'
    });
  } catch (error) {
    console.error('Reject rental error:', error);
    res.status(500).json({
      success: false,
      message: 'failed to reject rental request',
      error: error.message
    });
  }
};

exports.getOwnerRentalRequests = async (req, res) => {
  try {
    const ownerId = req.userId;
    const { status } = req.query;

    let query = supabase
      .from('rentals')
      .select(`
        *,
        product:products (*, product_photos (*)),
        renter:users!rentals_renter_id_fkey (id, first_name, last_name, email, profile_picture, average_rating)
      `)
      .eq('owner_id', ownerId)
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('rental_status', status);
    }

    const { data: rentals, error } = await query;

    if (error) throw error;

    res.status(200).json({
      success: true,
      data: { rentals }
    });
  } catch (error) {
    console.error('Get owner rentals error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get rental requests',
      error: error.message
    });
  }
};

exports.getRenterRentals = async (req, res) => {
  try {
    const renterId = req.userId;
    const { status } = req.query;

    let query = supabase
      .from('rentals')
      .select(`
        *,
        product:products (*, product_photos (*)),
        owner:users!rentals_owner_id_fkey (id, first_name, last_name, email, profile_picture)
      `)
      .eq('renter_id', renterId)
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('rental_status', status);
    }

    const { data: rentals, error } = await query;

    if (error) throw error;

    res.status(200).json({
      success: true,
      data: { rentals }
    });
  } catch (error) {
    console.error('Get renter rentals error:', error);
    res.status(500).json({
      success: false,
      message: 'failed to get renter rentals',
      error: error.message
    });
  }
};

// Get QR Code for a rental (owner only)
exports.getRentalQRCode = async (req, res) => {
  try {
    const ownerId = req.userId;
    const { rentalId } = req.params;

    // Get rental and verify owner
    const { data: rental, error: rentalError } = await supabase
      .from('rentals')
      .select('*, product:products(*)')
      .eq('id', rentalId)
      .single();

    if (rentalError || !rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found'
      });
    }

    if (rental.owner_id !== ownerId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to view this QR Code'
      });
    }

    // Check if QR code exists
    if (!rental.qr_code_data) {
      return res.status(404).json({
        success: false,
        message: 'QR Code not found for this rental'
      });
    }

    // Get QR token from qr_codes table
    const { data: qrCodeRecord } = await supabase
      .from('qr_codes')
      .select('token, expires_at, used_at')
      .eq('rental_id', rentalId)
      .single();

    res.status(200).json({
      success: true,
      data: {
        qr_code: rental.qr_code_data,
        qr_token: qrCodeRecord?.token || null,
        expires_at: qrCodeRecord?.expires_at || null,
        used: rental.qr_code_used || false,
        rental_status: rental.rental_status
      }
    });
  } catch (error) {
    console.error('Get QR Code error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get QR Code',
      error: error.message
    });
  }
};

exports.returnViaQR = async (req, res) => {
  try {
    const renterId = req.userId;
    const { rentalId } = req.params;
    const { qrToken } = req.body;

    if (!qrToken) {
      return res.status(400).json({
        success: false,
        message: 'QR Code token is required'
      });
    }

    // Verify and decode the JWT token
    let decodedToken;
    try {
      decodedToken = jwt.verify(qrToken, process.env.JWT_SECRET || 'your-secret-key');
    } catch (jwtError) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired QR Code token'
      });
    }

    // Validate token matches the rental
    if (decodedToken.rental_id !== rentalId) {
      return res.status(400).json({
        success: false,
        message: 'QR Code does not match this rental'
      });
    }

    // Get the rental
    const { data: rental, error: rentalError } = await supabase
      .from('rentals')
      .select('*, product:products(*), owner:users!rentals_owner_id_fkey(id, first_name, last_name, email), renter:users!rentals_renter_id_fkey(id, first_name, last_name, email)')
      .eq('id', rentalId)
      .single();

    if (rentalError || !rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found'
      });
    }

    // Validate renter is the one who rented
    if (rental.renter_id !== renterId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to return this rental'
      });
    }

    // Validate rental is ACTIVE (ongoing)
    if (rental.rental_status !== 'ACTIVE') {
      return res.status(400).json({
        success: false,
        message: `Rental is not active. Current status: ${rental.rental_status}`
      });
    }

    // Validate QR code hasn't been used
    if (rental.qr_code_used) {
      return res.status(400).json({
        success: false,
        message: 'This QR Code has already been used'
      });
    }

    // Validate current date >= end date (can return on or after end date)
    const endDate = new Date(rental.end_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    if (today < endDate) {
      return res.status(400).json({
        success: false,
        message: 'Cannot return item before rental end date'
      });
    }

    const returnTime = new Date().toISOString();

    // Update rental status to COMPLETED
    const { data: updatedRental, error: updateError } = await supabase
      .from('rentals')
      .update({
        rental_status: 'COMPLETED',
        return_time: returnTime,
        qr_code_used: true,
        updated_at: returnTime
      })
      .eq('id', rentalId)
      .select()
      .single();

    if (updateError) throw updateError;

    // Update calendar days: set all days from tomorrow onward to 'available'
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    // Get all calendar days for this rental
    const { data: calendarDays } = await supabase
      .from('calendar_days')
      .select('date')
      .eq('rental_id', rentalId);

    if (calendarDays && calendarDays.length > 0) {
      // Update all future calendar days to available
      const futureDates = calendarDays
        .map(day => new Date(day.date))
        .filter(date => date >= tomorrow)
        .map(date => date.toISOString().split('T')[0]);

      if (futureDates.length > 0) {
        await supabase
          .from('calendar_days')
          .update({ 
            rental_status: 'available',
            rental_id: null
          })
          .eq('product_id', rental.product_id)
          .in('date', futureDates);
      }

      // Mark past/current days as COMPLETED
      const pastDates = calendarDays
        .map(day => new Date(day.date))
        .filter(date => date < tomorrow)
        .map(date => date.toISOString().split('T')[0]);

      if (pastDates.length > 0) {
        await supabase
          .from('calendar_days')
          .update({ rental_status: 'COMPLETED' })
          .eq('rental_id', rentalId)
          .in('date', pastDates);
      }
    }

    // Update product status to available
    await supabase
      .from('products')
      .update({ rental_status: 'available' })
      .eq('product_id', rental.product_id);

    // Mark QR code as used
    await supabase
      .from('qr_codes')
      .update({
        used_at: returnTime,
        rental_status: 'COMPLETED',
        updated_at: returnTime
      })
      .eq('rental_id', rentalId);

    // Get renter and owner names for audit log
    const renterName = rental.renter ? `${rental.renter.first_name || ''} ${rental.renter.last_name || ''}`.trim() : 'Unknown';
    const ownerName = rental.owner ? `${rental.owner.first_name || ''} ${rental.owner.last_name || ''}`.trim() : 'Unknown';

    // Create audit log entry
    await supabase.from('audit_logs').insert({
      actor_id: renterId,
      action: 'RETURN_PRODUCT_VIA_QR',
      data: {
        rental_id: rentalId,
        return_time: returnTime,
        return_method: 'QR Code scan',
        renter_name: renterName,
        owner_name: ownerName,
        qr_code_confirmed: true
      },
      product_id: rental.product_id,
      rental_id: rentalId
    });

    // Send notification to owner
    try {
      await createNotification({
        userId: rental.owner_id,
        type: 'item_returned',
        title: 'Item Returned Successfully',
        message: `${renterName} has returned "${rental.product?.title || 'the item'}" via QR Code scan at ${new Date(returnTime).toLocaleString()}`,
        rentalId: rentalId,
        productId: rental.product_id,
        metadata: {
          rentalId: rentalId,
          renterId: renterId,
          renterName: renterName,
          returnTime: returnTime,
          returnMethod: 'QR Code scan'
        }
      });
    } catch (notifError) {
      console.error('❌ Failed to create notification:', notifError);
    }

    // Send notification to admin (if admin notification system exists)
    // This would typically be handled by a separate admin notification service

    res.status(200).json({
      success: true,
      message: 'Item returned successfully via QR Code',
      data: {
        rental: updatedRental,
        returnTime: returnTime,
        returnMethod: 'QR Code scan',
        renterName: renterName,
        ownerName: ownerName
      }
    });
  } catch (error) {
    console.error('Return via QR error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process return',
      error: error.message
    });
  }
};