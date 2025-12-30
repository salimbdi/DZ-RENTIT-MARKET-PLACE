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
        allowNull: false,
        field: 'product_id' // Map to snake_case column in database
      },
      renterId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'renter_id', // Map to snake_case column in database
        references: {
          model: 'users',
          key: 'id'
        }
      },
      ownerId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'owner_id', // Map to snake_case column in database
        references: {
          model: 'users',
          key: 'id'
        }
      },
      startDate: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'start_date' // Map to snake_case column in database
      },
      endDate: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'end_date' // Map to snake_case column in database
      },
      status: {
        type: DataTypes.STRING,
        defaultValue: 'pending',
        allowNull: false,
        field: 'rental_status' // Map to rental_status column in database
      },
      qrCodeData: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: 'qr_code_data' // Map to snake_case column in database
      },
      qrCodeUsed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'qr_code_used' // Map to snake_case column in database
      },
      returnTime: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'return_time' // Map to snake_case column in database
      }
    }, {
      tableName: 'rentals',
      sequelize,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    });
  }
}

module.exports = function (sequelize) {
  Rental.initialize(sequelize);
  return Rental;
};