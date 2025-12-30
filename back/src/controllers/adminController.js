const { supabase } = require('../config/supabase');
const bcrypt = require('bcrypt');


const ADMIN_PASSWORD = 'salim123'; 

exports.verifyAdminPassword = async (req, res) => {
  try {
    const { password } = req.body;

    const isValid = await bcrypt.compare(password, await bcrypt.hash(ADMIN_PASSWORD, 10));
    
    
    if (password !== ADMIN_PASSWORD) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Admin password verified successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error verifying admin password',
      error: error.message
    });
  }
};


// team-project-PROJET_GL/back/src/controllers/adminController.js

exports.getReturnedProducts = async (req, res) => {
    try {
      const { password } = req.query;
  
      if (password !== ADMIN_PASSWORD) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized'
        });
      }
  
      const { data: rentals, error } = await supabase
        .from('rentals')
        .select(`
          *,
          product:products (*, product_photos (*)),
          renter:users!rentals_renter_id_fkey (id, first_name, last_name, email, phone_number),
          owner:users!rentals_owner_id_fkey (id, first_name, last_name, email)
        `)
        .eq('rental_status', 'COMPLETED')
        .not('return_time', 'is', null)
        .order('return_time', { ascending: false });

      // Get return method from audit logs for each rental
      if (rentals && rentals.length > 0) {
        const rentalIds = rentals.map(r => r.id);
        const { data: returnLogs } = await supabase
          .from('audit_logs')
          .select('rental_id, data')
          .eq('action', 'RETURN_PRODUCT_VIA_QR')
          .in('rental_id', rentalIds);

        // Map return method to rentals
        rentals.forEach(rental => {
          const returnLog = returnLogs?.find(log => log.rental_id === rental.id);
          if (returnLog && returnLog.data) {
            rental.return_method = returnLog.data.return_method || 'QR Code scan';
            rental.qr_code_confirmed = returnLog.data.qr_code_confirmed || false;
          } else {
            rental.return_method = 'Manual'; // Fallback if no audit log
            rental.qr_code_confirmed = false;
          }
        });
      }
  
      if (error) throw error;
  
      res.status(200).json({
        success: true,
        data: { rentals }
      });
    } catch (error) {
      console.error('Get returned products error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to get returned products',
        error: error.message
      });
    }
  };
  
  exports.getAuditLogs = async (req, res) => {
    try {
      const { password } = req.query;
  
      if (password !== ADMIN_PASSWORD) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized'
        });
      }
  
      const { data: logs, error } = await supabase
        .from('audit_logs')
        .select(`
          *,
          actor:users!audit_logs_actor_id_fkey (id, first_name, last_name, email),
          product:products (product_id, title),
          rental:rentals (id, return_time, renter_id, owner_id)
        `)
        .order('created_at', { ascending: false })
        .limit(1000);

      // Enhance logs with return details for RETURN_PRODUCT_VIA_QR actions
      if (logs && logs.length > 0) {
        for (const log of logs) {
          if (log.action === 'RETURN_PRODUCT_VIA_QR' && log.data) {
            log.return_details = {
              return_method: log.data.return_method || 'QR Code scan',
              return_time: log.data.return_time || log.rental?.return_time,
              renter_name: log.data.renter_name || null,
              owner_name: log.data.owner_name || null,
              qr_code_confirmed: log.data.qr_code_confirmed || false
            };
          }
        }
      }
  
      if (error) throw error;
  
      res.status(200).json({
        success: true,
        data: { logs }
      });
    } catch (error) {
      console.error('Get audit logs error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to get audit logs',
        error: error.message
      });
    }
  };


exports.getAllUsers = async (req, res) => {
  try {
    const { password } = req.query;

    if (password !== ADMIN_PASSWORD) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized'
      });
    }

    const { data: users, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.status(200).json({
      success: true,
      data: { users }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get users',
      error: error.message
    });
  }
};