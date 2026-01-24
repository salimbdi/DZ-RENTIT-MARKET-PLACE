const { DataTypes, Model } = require('sequelize');

class Notification extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'user_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      type: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          isIn: [['reservation_request', 'reservation_approved', 'reservation_rejected', 'reservation_cancelled', 'reservation_expired', 'account_suspended', 'account_unsuspended', 'system', 'message', 'review_received']]
        }
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      relatedEntityType: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'related_entity_type'
      },
      relatedEntityId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'related_entity_id'
      },
      isRead: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        field: 'is_read',
        defaultValue: false
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      }
    }, {
      tableName: 'notifications',
      sequelize,
      underscored: true,
      timestamps: true,
      updatedAt: false
    });
  }
}

module.exports = function (sequelize) {
  Notification.initialize(sequelize);
  return Notification;
};