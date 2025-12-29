const { DataTypes, Model } = require('sequelize');

class Conversation extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      participant1Id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      participant2Id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      rentalId: {
        type: DataTypes.UUID,
        allowNull: true
      },
      productId: {
        type: DataTypes.UUID,
        allowNull: true
      },
      lastMessageAt: {
        type: DataTypes.DATE,
        allowNull: true
      }
    }, {
      tableName: 'conversations',
      sequelize,
      timestamps: true
    });
  }
}

module.exports = function (sequelize) {
  Conversation.initialize(sequelize);
  return Conversation;
};
