const { DataTypes, Model } = require('sequelize');

class PlatformStat extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      statDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        field: 'stat_date',
        unique: true
      },
      totalUsers: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'total_users',
        defaultValue: 0
      },
      newUsersToday: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'new_users_today',
        defaultValue: 0
      },
      totalItems: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'total_items',
        defaultValue: 0
      },
      newItemsToday: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'new_items_today',
        defaultValue: 0
      },
      totalReservations: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'total_reservations',
        defaultValue: 0
      },
      newReservationsToday: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'new_reservations_today',
        defaultValue: 0
      },
      completedReservations: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'completed_reservations',
        defaultValue: 0
      },
      revenueToday: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: true,
        field: 'revenue_today',
        defaultValue: 0
      },
      activeRentals: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'active_rentals',
        defaultValue: 0
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: true,
        field: 'created_at'
      }
    }, {
      tableName: 'platform_stats',
      sequelize,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false
    });
  }
}

module.exports = function (sequelize) {
  PlatformStat.initialize(sequelize);
  return PlatformStat;
};