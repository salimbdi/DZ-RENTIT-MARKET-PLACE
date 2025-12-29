const { DataTypes, Model } = require('sequelize');

class Rental extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      productId: {
        type: DataTypes.UUID,
        allowNull: false
      },
      renterId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      ownerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      startDate: {
        type: DataTypes.DATE,
        allowNull: false
      },
      endDate: {
        type: DataTypes.DATE,
        allowNull: false
      },
      status: {
        type: DataTypes.STRING,
        defaultValue: 'pending',
        allowNull: false
      },
      qrCodeData: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      qrCodeUsed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
      },
      returnTime: {
        type: DataTypes.DATE,
        allowNull: true
      }
    }, {
      tableName: 'rentals',
      sequelize,
      timestamps: true
    });
  }
}

module.exports = function (sequelize) {
  Rental.initialize(sequelize);
  return Rental;
};
