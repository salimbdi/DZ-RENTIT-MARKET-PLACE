const QRCode = require('qrcode');
const { Rental } = require('../models');
const { Op } = require('sequelize');

/**
 * Generate QR Code for rental return
 */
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
    const rental = await Rental.findOne({
      where: {
        id: rentalId,
        [Op.or]: [
          { renterId: userId },
          { ownerId: userId }
        ]
      }
    });

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found or access denied'
      });
    }

    const qrData = {
      rentalId,
      productId: productId || rental.productId,
      userId,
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
    await rental.update({
      qrCodeData: qrCodeURL,
      qrCodeUsed: false
    });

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

/**
 * Verify QR Code for rental return
 */
exports.verifyQRCode = async (req, res) => {
  try {
    const { qrData } = req.body;

    if (!qrData) {
      return res.status(400).json({
        success: false,
        message: 'Please provide QR code data'
      });
    }

    let parsedData;
    try {
      parsedData = typeof qrData === 'string' ? JSON.parse(qrData) : qrData;
    } catch (error) {
      return res.status(400).json({
        success: false,
        message: 'Invalid QR code format'
      });
    }

    if (parsedData.type !== 'rental_return') {
      return res.status(400).json({
        success: false,
        message: 'Invalid QR code type'
      });
    }

    // Find rental
    const rental = await Rental.findOne({
      where: {
        id: parsedData.rentalId
      }
    });

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found'
      });
    }

    // Check if QR code already used
    if (rental.qrCodeUsed) {
      return res.status(400).json({
        success: false,
        message: 'QR Code has already been used'
      });
    }

    // Update rental status
    await rental.update({
      qrCodeUsed: true,
      returnTime: new Date(),
      status: 'completed'
    });

    res.status(200).json({
      success: true,
      message: 'تم تسجيل الإرجاع بنجاح',
      data: {
        returnTime: new Date(),
        rental: {
          id: rental.id,
          status: 'completed'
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
