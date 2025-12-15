const { DataTypes, Model } = require('sequelize');

class Report extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      reporterId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'reporter_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      reportedUserId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'reported_user_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      reportedItemId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'reported_item_id',
        references: {
          model: 'items',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      reportType: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'report_type',
        validate: {
          isIn: [['spam', 'inappropriate', 'scam', 'other']]
        }
      },
      reason: {
        type: DataTypes.STRING,
        allowNull: false
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      status: {
        type: DataTypes.STRING,
        allowNull: true,
        defaultValue: 'pending',
        validate: {
          isIn: [['pending', 'resolved', 'rejected']]
        }
      },
      adminNotes: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'admin_notes'
      },
      resolvedBy: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'resolved_by',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
      },
      resolvedAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'resolved_at'
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      }
    }, {
      tableName: 'reports',
      sequelize,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false
    });
  }
}

module.exports = function (sequelize) {
  Report.initialize(sequelize);
  return Report;
};