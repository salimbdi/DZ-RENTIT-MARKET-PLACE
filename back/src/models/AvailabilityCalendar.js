const { DataTypes, Model } = require('sequelize');

class AvailabilityCalendar extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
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
      date: {
        type: DataTypes.DATEONLY,
        allowNull: false
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'available',
        validate: {
          isIn: [['available', 'pending_approval', 'reserved', 'blocked_by_owner']]
        }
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
      createdAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'created_at'
      }
    }, {
      tableName: 'availability_calendar',
      sequelize,
      underscored: true,
      timestamps: true,
      updatedAt: false,
      indexes: [
        {
          unique: true,
          fields: ['item_id', 'date']
        }
      ]
    });
  }
}

module.exports = function (sequelize) {
  AvailabilityCalendar.initialize(sequelize);
  return AvailabilityCalendar;
};