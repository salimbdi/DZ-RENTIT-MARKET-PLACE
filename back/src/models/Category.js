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
        allowNull: false,
        unique: true
      },
      slug: {
        type: DataTypes.STRING,
        allowNull: true // Should be unique in production
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      icon: {
        type: DataTypes.STRING,
        allowNull: true
      },
      orderIndex: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      }
    }, {
      tableName: 'categories',
      sequelize,
      timestamps: true
    });
  }
}

module.exports = function (sequelize) {
  Category.initialize(sequelize);
  return Category;
};