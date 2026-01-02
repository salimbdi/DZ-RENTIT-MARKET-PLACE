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
        field: 'user_id', // Map to snake_case column in database
        references: {
          model: 'users',
          key: 'id'
        }
      },
      type: {
        type: DataTypes.STRING,  // ⚠️ غيّر من ENUM إلى STRING
        allowNull: false
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      rentalId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'rental_id', // Map to snake_case column in database
        references: {
          model: 'rentals',
          key: 'id'
        }
      },
      productId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'product_id' // Map to snake_case column in database
      },
      conversationId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'conversation_id', // Map to snake_case column in database
        references: {
          model: 'conversations',
          key: 'id'
        }
      },
      isRead: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
        field: 'is_read' // Map to snake_case column in database
      },
      metadata: {
        type: DataTypes.JSON,
        allowNull: true,
        defaultValue: {}
      }
    }, {
      tableName: 'notifications',
      sequelize,
      timestamps: true
    });
  }
}

module.exports = function (sequelize) {
  Notification.initialize(sequelize);
  return Notification;
};

