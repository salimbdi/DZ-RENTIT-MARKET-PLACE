const { DataTypes, Model } = require('sequelize');

class Product extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      ownerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        }
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      categoryId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: 'categories',
          key: 'id'
        }
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
      },
      location: {
        type: DataTypes.STRING,
        allowNull: true
      },
      images: {
        type: DataTypes.JSON, // Array of image URLs
        allowNull: true,
        defaultValue: []
      },
      status: {
        type: DataTypes.ENUM('available', 'unavailable', 'rented'),
        defaultValue: 'available',
        allowNull: false
      },
      rating: {
        type: DataTypes.DECIMAL(2, 1),
        defaultValue: 0.0
      },
      totalRentals: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      }
    }, {
      tableName: 'products',
      sequelize,
      timestamps: true
    });
  }
}

module.exports = function (sequelize) {
  Product.initialize(sequelize);
  return Product;
};