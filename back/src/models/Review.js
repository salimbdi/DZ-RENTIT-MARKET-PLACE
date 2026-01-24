const { DataTypes, Model } = require('sequelize');

class Review extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      reservationId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'reservation_id',
        references: {
          model: 'reservations',
          key: 'id'
        },
        onDelete: 'SET NULL',
        onUpdate: 'CASCADE'
      },
      reviewerId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'reviewer_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      revieweeId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'reviewee_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      itemId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'item_id',
        references: {
          model: 'items',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: 1,
          max: 5
        }
      },
      comment: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      reviewType: {
        type: DataTypes.STRING,
        allowNull: false,
        field: 'review_type',
        validate: {
          isIn: [['item', 'user']]
        }
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      }
    }, {
      tableName: 'reviews',
      sequelize,
      underscored: true,
      timestamps: true,
      updatedAt: false,
      indexes: [
        {
          unique: true,
          fields: ['item_id', 'reviewer_id'],
          name: 'unique_item_reviewer'
        }
      ]
    });
  }
}

module.exports = function (sequelize) {
  Review.initialize(sequelize);
  return Review;
};