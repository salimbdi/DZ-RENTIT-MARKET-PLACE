const { DataTypes, Model } = require('sequelize');

class Item extends Model {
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
        field: 'owner_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      categoryId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'category_id',
        references: {
          model: 'categories',
          key: 'id'
        },
        onDelete: 'RESTRICT',
        onUpdate: 'CASCADE'
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      dailyPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        field: 'daily_price'
      },
      depositAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        field: 'deposit_amount',
        defaultValue: 0
      },
      address: {
        type: DataTypes.STRING,
        allowNull: true
      },
      city: {
        type: DataTypes.STRING,
        allowNull: true
      },
      wilaya: {
        type: DataTypes.STRING,
        allowNull: true
      },
      latitude: {
        type: DataTypes.DECIMAL(10, 8),
        allowNull: true
      },
      longitude: {
        type: DataTypes.DECIMAL(11, 8),
        allowNull: true
      },
      condition: {
        type: DataTypes.STRING,
        allowNull: true
      },
      isAvailable: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        field: 'is_available',
        defaultValue: true
      },
      totalRentals: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'total_rentals',
        defaultValue: 0
      },
      ratingAverage: {
        type: DataTypes.DECIMAL(3, 2),
        allowNull: true,
        field: 'rating_average',
        defaultValue: 0.00
      },
      totalReviews: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'total_reviews',
        defaultValue: 0
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'updated_at'
      }
    }, {
      tableName: 'items',
      sequelize,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    });
  }
}

module.exports = function (sequelize) {
  Item.initialize(sequelize);
  return Item;
};