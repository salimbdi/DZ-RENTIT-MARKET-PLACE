const { DataTypes, Model } = require('sequelize');

class VerificationCode extends Model {
  // Method to check if code is expired
  isExpired() {
    return new Date() > this.expiresAt;
  }

  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: 'user_id',
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },
      code: {
        type: DataTypes.STRING(6),
        allowNull: false
      },
      expiresAt: {
        type: DataTypes.DATE,
        allowNull: false,
        field: 'expires_at'
      },
      isUsed: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_used'
      }
    }, {
      tableName: 'verification_codes',
      sequelize,
      timestamps: true,
      underscored: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    });
  }
}

module.exports = function (sequelize) {
  VerificationCode.initialize(sequelize);
  return VerificationCode;
}