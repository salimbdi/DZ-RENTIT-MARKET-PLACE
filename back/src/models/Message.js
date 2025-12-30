const { DataTypes, Model } = require('sequelize');

class Message extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      conversationId: {  
        type: DataTypes.UUID,
        allowNull: true,
        field: 'conversation_id' 
      },
      reservationId: {  
        type: DataTypes.UUID,
        allowNull: true,
        field: 'reservation_id',
        references: {
          model: 'rentals',  // ⚠️ ربما rentals بدلاً من conversations
          key: 'id'
        }
      },
      senderId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'sender_id',
        references: {
          model: 'users',
          key: 'id'
        }
      },
      receiverId: {  // ⚠️ هذا العمود موجود في schema
        type: DataTypes.UUID,
        allowNull: true,
        field: 'receiver_id',
        references: {
          model: 'users',
          key: 'id'
        }
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      isRead: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_read'
      }
    }, {
      tableName: 'messages',
      sequelize,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    });
  }
}

module.exports = function (sequelize) {
  Message.initialize(sequelize);
  return Message;
};