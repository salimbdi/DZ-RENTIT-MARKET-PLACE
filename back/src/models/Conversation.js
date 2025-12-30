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
        field: 'participant1Id', // Map to snake_case column in database
        references: {
          model: 'users',
          key: 'id'
        }
      },
      participant2Id: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'participant2Id', // Map to snake_case column in database
        references: {
          model: 'users',
          key: 'id'
        }
      },
      rentalId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'rentalId' // Map to snake_case column in database
      },
      productId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'productId' // Map to snake_case column in database
      },
      lastMessageAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'lastMessageAt' // Map to snake_case column in database
      }
    }, {
      tableName: 'conversations',
      sequelize,
      timestamps: true,
      createdAt: 'createdAt',
      updatedAt: 'updatedAt'
    });
  }
}

module.exports = function (sequelize) {
  Conversation.initialize(sequelize);
  return Conversation;
};