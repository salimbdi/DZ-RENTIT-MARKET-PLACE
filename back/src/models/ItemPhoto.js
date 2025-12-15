const { DataTypes, Model } = require('sequelize');

class ItemPhoto extends Model {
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
      url: {
        type: DataTypes.STRING,
        allowNull: false
      },
      isPrimary: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        field: 'is_primary',
        defaultValue: false
      },
      orderIndex: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: 'order_index',
        defaultValue: 0
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'created_at'
      }
    }, {
      tableName: 'item_photos',
      sequelize,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false
    });
  }
}

module.exports = function (sequelize) {
  ItemPhoto.initialize(sequelize);
  return ItemPhoto;
};