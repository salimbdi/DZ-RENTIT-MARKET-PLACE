const { DataTypes, Model } = require('sequelize');

class Message extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      reservationId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'reservation_id',
        references: {
          model: 'reservations',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      senderId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'sender_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      receiverId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'receiver_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false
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
      tableName: 'messages',
      sequelize,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false
    });
  }
}

module.exports = function (sequelize) {
  Message.initialize(sequelize);
  return Message;
};