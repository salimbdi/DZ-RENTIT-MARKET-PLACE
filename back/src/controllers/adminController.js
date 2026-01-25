const { User, Item, Reservation, Report, Notification, PlatformStat, Category, ItemPhoto } = require('../models');
const { Op, Sequelize } = require('sequelize');

/**
 * Get platform statistics
 */
exports.getPlatformStats = async (req, res) => {
  try {
    const stats = {};

    // Get recent platform stats from PlatformStat table
    const recentStats = await PlatformStat.findOne({
      order: [['createdAt', 'DESC']]
    });

    if (recentStats) {
      stats.platform = recentStats.toJSON();
    }

    // Count totals
    stats.totals = {
      users: await User.count(),
      items: await Item.count(),
      reservations: await Reservation.count(),
      reports: await Report.count(),
      activeReservations: await Reservation.count({ where: { status: ['active', 'approved'] } }),
      availableItems: await Item.count({ where: { isAvailable: true } }),
      pendingItems: 0 // Placeholder until approval workflow is implemented
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Get platform stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during stats retrieval',
      error: error.message
    });
  }
};

/**
 * Get all users
 */
exports.getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'DESC' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let whereClause = {};
    if (search) {
      whereClause[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: users } = await User.findAndCountAll({
      where: whereClause,
      attributes: { exclude: ['password'] },
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortBy, sortOrder]]
    });

    res.status(200).json({
      success: true,
      data: {
        users,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / parseInt(limit)),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during users retrieval',
      error: error.message
    });
  }
};

/**
 * Get user by ID
 */
exports.getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { user }
    });
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during user retrieval',
      error: error.message
    });
  }
};

/**
 * Toggle user suspension
 */
exports.toggleUserSuspend = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // In a real system, you'd want to store suspension status properly
    // For now, we'll just use the role field to indicate suspended status
    const isCurrentlySuspended = user.role === 'suspended';

    if (isCurrentlySuspended) {
      await user.update({ role: 'user' });
    } else {
      await user.update({ role: 'suspended' });
    }

    // Create notification for the user
    await Notification.create({
      userId: user.id,
      type: isCurrentlySuspended ? 'account_unsuspended' : 'account_suspended',
      title: isCurrentlySuspended ? 'Account Unsuspended' : 'Account Suspended',
      message: isCurrentlySuspended
        ? 'Your account has been unsuspended by an administrator'
        : 'Your account has been suspended by an administrator',
      relatedEntityType: 'user',
      relatedEntityId: user.id
    });

    res.status(200).json({
      success: true,
      message: `User ${isCurrentlySuspended ? 'unsuspended' : 'suspended'} successfully`,
      data: { user: { ...user.toJSON(), role: isCurrentlySuspended ? 'user' : 'suspended' } }
    });
  } catch (error) {
    console.error('Toggle user suspension error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during user suspension',
      error: error.message
    });
  }
};

/**
 * Verify user
 */
exports.verifyUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await user.update({ isEmailVerified: true });

    // Create notification for the user
    await Notification.create({
      userId: user.id,
      type: 'account_verified',
      title: 'Account Verified',
      message: 'Your account has been verified by an administrator',
      relatedEntityType: 'user',
      relatedEntityId: user.id
    });

    res.status(200).json({
      success: true,
      message: 'User verified successfully',
      data: { user: { ...user.toJSON(), isEmailVerified: true } }
    });
  } catch (error) {
    console.error('Verify user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during user verification',
      error: error.message
    });
  }
};

/**
 * Get all items (admin)
 */
exports.getAllItems = async (req, res) => {
  try {
    const { page = 1, limit = 10, search, status, sortBy = 'createdAt', sortOrder = 'DESC' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let whereClause = {};
    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (status) {
      // For admin, we might want to filter by approval status or availability
      // Currently our schema doesn't have explicit approval status, so we'll skip for now
    }

    const { count, rows: items } = await Item.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'firstName', 'lastName', 'email'],
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: ItemPhoto,
          as: 'photos',
          attributes: ['id', 'url', 'isPrimary'],
          required: false
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortBy, sortOrder]]
    });

    res.status(200).json({
      success: true,
      data: {
        items,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / parseInt(limit)),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all items error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during items retrieval',
      error: error.message
    });
  }
};

/**
 * Get item by ID (admin)
 */
exports.getItemById = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id, {
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'firstName', 'lastName', 'email', 'averageRating'],
        },
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: ItemPhoto,
          as: 'photos',
          attributes: ['id', 'url', 'isPrimary'],
          required: false
        },
        {
          model: Reservation,
          as: 'reservations',
          attributes: ['id', 'status', 'startDate', 'endDate'],
          required: false
        }
      ]
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { item }
    });
  } catch (error) {
    console.error('Get item by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item retrieval',
      error: error.message
    });
  }
};

/**
 * Approve item (admin) - This would be for moderation purposes
 */
exports.approveItem = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // In a real system, you might have an isApproved column
    // For now, we'll just acknowledge the approval
    // This could be implemented by adding an 'approved' status field to items

    res.status(200).json({
      success: true,
      message: 'Item approved successfully',
      data: { item }
    });
  } catch (error) {
    console.error('Approve item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item approval',
      error: error.message
    });
  }
};

/**
 * Reject item (admin)
 */
exports.rejectItem = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // In a real system, you would remove the item or mark as rejected
    // For now, just return a success message

    res.status(200).json({
      success: true,
      message: 'Item rejected successfully',
      data: { item }
    });
  } catch (error) {
    console.error('Reject item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item rejection',
      error: error.message
    });
  }
};

/**
 * Delete item (admin)
 */
exports.deleteItem = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    await item.destroy();

    res.status(200).json({
      success: true,
      message: 'Item deleted successfully'
    });
  } catch (error) {
    console.error('Delete item error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item deletion',
      error: error.message
    });
  }
};

/**
 * Toggle item approval (admin)
 */
exports.toggleItemApproval = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await Item.findByPk(id);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found'
      });
    }

    // Placeholder for toggling approval status
    // In a real system, you'd have approval flags on the item record

    res.status(200).json({
      success: true,
      message: 'Item approval status updated',
      data: { item }
    });
  } catch (error) {
    console.error('Toggle item approval error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during item approval toggle',
      error: error.message
    });
  }
};

/**
 * Get all rentals (admin)
 */
exports.getAllRentals = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, sortBy = 'createdAt', sortOrder = 'DESC' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let whereClause = {};
    if (status) {
      whereClause.status = status;
    }

    const { count, rows: reservations } = await Reservation.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: Item,
          as: 'item',
          attributes: ['id', 'title', 'dailyPrice'],
          include: [{
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName']
          }]
        },
        {
          model: User,
          as: 'renter',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'firstName', 'lastName', 'email']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortBy, sortOrder]]
    });

    res.status(200).json({
      success: true,
      data: {
        reservations,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / parseInt(limit)),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all rentals error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during rentals retrieval',
      error: error.message
    });
  }
};

/**
 * Get rental by ID (admin)
 */
exports.getRentalById = async (req, res) => {
  try {
    const { id } = req.params;

    const reservation = await Reservation.findByPk(id, {
      include: [
        {
          model: Item,
          as: 'item',
          attributes: ['id', 'title', 'description'],
          include: [{
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName', 'email']
          }]
        },
        {
          model: User,
          as: 'renter',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'firstName', 'lastName', 'email']
        }
      ]
    });

    if (!reservation) {
      return res.status(404).json({
        success: false,
        message: 'Reservation not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { reservation }
    });
  } catch (error) {
    console.error('Get rental by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during rental retrieval',
      error: error.message
    });
  }
};

/**
 * Get all reports (admin)
 */
exports.getAllReports = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, sortBy = 'createdAt', sortOrder = 'DESC' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let whereClause = {};
    if (status) {
      whereClause.status = status;
    }

    const { count, rows: reports } = await Report.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'reporter',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: User,
          as: 'reportedUser',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: Item,
          as: 'reportedItem',
          attributes: ['id', 'title']
        },
        {
          model: User,
          as: 'resolvedAdmin',
          attributes: ['id', 'firstName', 'lastName']
        }
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortBy, sortOrder]]
    });

    res.status(200).json({
      success: true,
      data: {
        reports,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / parseInt(limit)),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('Get all reports error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during reports retrieval',
      error: error.message
    });
  }
};

/**
 * Get report by ID (admin)
 */
exports.getReportById = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await Report.findByPk(id, {
      include: [
        {
          model: User,
          as: 'reporter',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: User,
          as: 'reportedUser',
          attributes: ['id', 'firstName', 'lastName', 'email']
        },
        {
          model: Item,
          as: 'reportedItem',
          attributes: ['id', 'title', 'description']
        },
        {
          model: User,
          as: 'resolvedAdmin',
          attributes: ['id', 'firstName', 'lastName']
        }
      ]
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { report }
    });
  } catch (error) {
    console.error('Get report by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during report retrieval',
      error: error.message
    });
  }
};

/**
 * Resolve report (admin)
 */
exports.resolveReport = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await Report.findByPk(id);
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    await report.update({
      status: 'resolved',
      resolvedBy: req.userId,
      resolvedAt: new Date()
    });

    // Create notification for the reporter
    await Notification.create({
      userId: report.reporterId,
      type: 'report_resolved',
      title: 'Report Resolved',
      message: `Your report regarding ${report.reportType} has been resolved by an administrator`,
      relatedEntityType: 'report',
      relatedEntityId: report.id
    });

    res.status(200).json({
      success: true,
      message: 'Report resolved successfully',
      data: { report }
    });
  } catch (error) {
    console.error('Resolve report error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during report resolution',
      error: error.message
    });
  }
};

/**
 * Reject report (admin)
 */
exports.rejectReport = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await Report.findByPk(id);
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    await report.update({
      status: 'rejected',
      resolvedBy: req.userId,
      resolvedAt: new Date()
    });

    // Create notification for the reporter
    await Notification.create({
      userId: report.reporterId,
      type: 'report_rejected',
      title: 'Report Rejected',
      message: `Your report regarding ${report.reportType} has been rejected by an administrator`,
      relatedEntityType: 'report',
      relatedEntityId: report.id
    });

    res.status(200).json({
      success: true,
      message: 'Report rejected successfully',
      data: { report }
    });
  } catch (error) {
    console.error('Reject report error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during report rejection',
      error: error.message
    });
  }
};

/**
 * Get verifications (admin)
 */
exports.getVerifications = async (req, res) => {
  try {
    // Since we don't have a dedicated verification documents table in the schema,
    // we'll return pending email verifications for now
    const unverifiedUsers = await User.findAll({
      where: { isEmailVerified: false },
      attributes: ['id', 'email', 'firstName', 'lastName', 'createdAt']
    });

    res.status(200).json({
      success: true,
      data: { unverifiedUsers }
    });
  } catch (error) {
    console.error('Get verifications error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during verifications retrieval',
      error: error.message
    });
  }
};

/**
 * Approve verification (admin)
 */
exports.approveVerification = async (req, res) => {
  try {
    // Since we're using email verification codes, this would normally be for document verification
    // For our system, we'll treat this as approving email verification
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    await user.update({ isEmailVerified: true });

    res.status(200).json({
      success: true,
      message: 'User verification approved',
      data: { user: { ...user.toJSON(), isEmailVerified: true } }
    });
  } catch (error) {
    console.error('Approve verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during verification approval',
      error: error.message
    });
  }
};

/**
 * Reject verification (admin)
 */
exports.rejectVerification = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // In a real system, you might want to reset verification status
    // For now, we'll just acknowledge the rejection

    res.status(200).json({
      success: true,
      message: 'User verification rejected',
      data: { user }
    });
  } catch (error) {
    console.error('Reject verification error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during verification rejection',
      error: error.message
    });
  }
};

/**
 * Get analytics (admin)
 */
exports.getAnalytics = async (req, res) => {
  try {
    // Get comprehensive analytics data
    const analytics = {
      users: {
        total: await User.count(),
        today: await User.count({
          where: {
            createdAt: {
              [Op.gte]: new Date(new Date().setHours(0, 0, 0, 0))
            }
          }
        }),
        monthlyGrowth: [] // Would calculate from historical data
      },
      items: {
        total: await Item.count(),
        today: await Item.count({
          where: {
            createdAt: {
              [Op.gte]: new Date(new Date().setHours(0, 0, 0, 0))
            }
          }
        })
      },
      reservations: {
        total: await Reservation.count(),
        today: await Reservation.count({
          where: {
            createdAt: {
              [Op.gte]: new Date(new Date().setHours(0, 0, 0, 0))
            }
          }
        }),
        statusBreakdown: {}
      },
      revenue: {
        today: 0, // Would calculate based on completed reservations
        monthly: 0 // Would calculate based on completed reservations
      }
    };

    // Count reservation statuses
    const statusCounts = await Reservation.findAll({
      attributes: ['status', [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']],
      group: ['status'],
      raw: true
    });

    analytics.reservations.statusBreakdown = statusCounts.reduce((acc, curr) => {
      acc[curr.status] = curr.count;
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      data: analytics
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during analytics retrieval',
      error: error.message
    });
  }
};

/**
 * Get platform settings (admin)
 */
exports.getPlatformSettings = async (req, res) => {
  try {
    // For now, return placeholder settings
    // In a real system, this would come from a settings table
    const settings = {
      general: {
        siteName: 'DZ-RentIt',
        siteUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
        maintenanceMode: false
      },
      verification: {
        emailVerificationRequired: true,
        manualVerificationRequired: false,
        verificationFee: 0
      },
      payments: {
        commissionRate: 5, // 5% commission
        minimumWithdrawal: 1000, // DZD
        paymentMethods: ['cash', 'bank_transfer']
      },
      categories: {
        allowNewCategories: true,
        autoApproveCategories: true
      }
    };

    res.status(200).json({
      success: true,
      data: settings
    });
  } catch (error) {
    console.error('Get platform settings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during settings retrieval',
      error: error.message
    });
  }
};

/**
 * Update platform settings (admin)
 */
exports.updatePlatformSettings = async (req, res) => {
  try {
    // For now, return success with the new settings
    // In a real system, these would be stored in a database table
    const newSettings = req.body;

    res.status(200).json({
      success: true,
      message: 'Platform settings updated successfully',
      data: { settings: newSettings }
    });
  } catch (error) {
    console.error('Update platform settings error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during settings update',
      error: error.message
    });
  }
};

/**
 * Update user role (admin)
 */
exports.updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    // Validate role
    if (!role || !['user', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role. Valid roles are: user, admin'
      });
    }

    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update user role
    await user.update({ role });

    res.status(200).json({
      success: true,
      message: `User role updated to ${role} successfully`,
      data: { user: { ...user.toJSON(), role } }
    });
  } catch (error) {
    console.error('Update user role error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during user role update',
      error: error.message
    });
  }
};