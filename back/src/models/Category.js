const { DataTypes, Model } = require('sequelize');

class Category extends Model {
  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      parentId: {
        type: DataTypes.UUID,
        allowNull: true,
        field: 'parent_id',
        references: {
          model: 'categories',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      icon: {
        type: DataTypes.STRING,
        allowNull: true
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
        field: 'created_at',
        defaultValue: DataTypes.NOW
      }
    }, {
      tableName: 'categories',
      sequelize,
      underscored: true,
      timestamps: true
    });
  }
}

module.exports = function (sequelize) {
  Category.initialize(sequelize);
  return Category;
};