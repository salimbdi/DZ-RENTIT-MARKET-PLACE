// team-project-PROJET_GL/back/src/controllers/qrController.js

const QRCode = require('qrcode');
const { supabase } = require('../config/supabase');

exports.generateRentalQR = async (req, res) => {
  try {
    const { rentalId, productId } = req.body;
    const userId = req.userId;

    if (!rentalId) {
      return res.status(400).json({
        success: false,
        message: 'Please provide rentalId'
      });
    }

    // Verify rental exists and user has permission
    const { data: rental, error: rentalError } = await supabase
      .from('rentals')
      .select('*')
      .eq('id', rentalId)
      .or(`renter_id.eq.${userId},owner_id.eq.${userId}`)
      .single();

    if (rentalError || !rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found or access denied'
      });
    }

    const qrData = {
      rental_id: rentalId,
      product_id: productId || rental.product_id,
      renter_id: rental.renter_id,
      owner_id: rental.owner_id,
      type: 'rental_return',
      timestamp: new Date().toISOString(),
      uniqueCode: Math.random().toString(36).substring(7)
    };

    // Generate QR Code as Data URL
    const qrCodeURL = await QRCode.toDataURL(JSON.stringify(qrData), {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      quality: 0.92,
      margin: 1
    });

    // Save QR code data to rental
    await supabase
      .from('rentals')
      .update({
        qrCodeData: qrCodeURL,
        qrCodeUsed: false
      })
      .eq('id', rentalId);

    res.status(200).json({
      success: true,
      data: {
        qrCode: qrCodeURL,
        qrData: qrData
      }
    });

  } catch (error) {
    console.error('Generate QR error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.verifyQRCode = async (req, res) => {
  try {
    const { qrData } = req.body;

    if (!qrData) {
      return res.status(400).json({
        success: false,
        message: 'Please provide QR Code data'
      });
    }

    let parsedData;
    try {
      parsedData = typeof qrData === 'string' ? JSON.parse(qrData) : qrData;
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid QR Code format'
      });
    }

    if (parsedData.type !== 'rental_return') {
      return res.status(400).json({
        success: false,
        message: 'Invalid QR Code type'
      });
    }

    // البحث عن الإيجار
    const { data: rental, error: rentalError } = await supabase
      .from('rentals')
      .select('*, renter:users!rentals_renter_id_fkey(*)')
      .eq('id', parsedData.rental_id)
      .single();

    if (rentalError || !rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental request not found'
      });
    }

    // التحقق من QR Code
    const { data: qrCode } = await supabase
      .from('qr_codes')
      .select('*')
      .eq('rental_id', parsedData.rental_id)
      .eq('rental_status', 'ACTIVE')
      .is('used_at', null)
      .single();

    if (!qrCode) {
      return res.status(400).json({
        success: false,
        message: 'QR Code is invalid or already used'
      });
    }

    // التحقق من انتهاء الصلاحية
    const expiresAt = new Date(qrCode.expires_at);
    if (new Date() > expiresAt) {
      return res.status(400).json({
        success: false,
        message: 'QR Code expired'
      });
    }

    // تحديث حالة الإيجار
    await supabase
      .from('rentals')
      .update({
        rental_status: 'COMPLETED',
        return_time: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .eq('id', parsedData.rental_id);

    // تحديث QR Code
    await supabase
      .from('qr_codes')
      .update({
        used_at: new Date().toISOString(),
        rental_status: 'COMPLETED',
        updated_at: new Date().toISOString()
      })
      .eq('id', qrCode.id);

    // تحديث أيام التقويم لإتاحتها مرة أخرى
    await supabase
      .from('calendar_days')
      .update({
        rental_status: 'COMPLETED'
      })
      .eq('rental_id', parsedData.rental_id);

   
    await supabase
      .from('products')
      .update({
        rental_status: 'ACTIVE'
      })
      .eq('product_id', rental.product_id); 

    // تسجيل في audit_logs
    await supabase.from('audit_logs').insert({
      actor_id: parsedData.renter_id,
      action: 'RETURN_PRODUCT',
      data: {
        rental_id: parsedData.rental_id,
        return_time: new Date().toISOString(),
        renter_name: `${rental.renter?.first_name || ''} ${rental.renter?.last_name || ''}`
      },
      product_id: rental.product_id,
      rental_id: parsedData.rental_id
    });

    res.status(200).json({
      success: true,
      message: 'Returned product successfully',
      data: {
        return_time: new Date().toISOString(),
        rental: {
          id: rental.id,
          status: 'COMPLETED',
          renter_name: `${rental.renter?.first_name || ''} ${rental.renter?.last_name || ''}`
        }
      }
    });
  } catch (error) {
    console.error('Verify QR error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};