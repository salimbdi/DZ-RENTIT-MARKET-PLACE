const { DataTypes, Model } = require('sequelize');
const bcrypt = require('bcrypt');

class User extends Model {
  // Method to compare password
  async comparePassword(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
  }

  static initialize(sequelize) {
    this.init({
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true
        }
      },
      password: {
        type: DataTypes.STRING,
        allowNull: true // Allow null for Google OAuth users
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: true, // Allow null for Google OAuth users
        field: 'first_name'
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: true, // Allow null for Google OAuth users
        field: 'last_name'
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'phone_number'
      },
      isEmailVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        field: 'is_email_verified'
      },
      profilePicture: {
        type: DataTypes.STRING,
        allowNull: true,
        field: 'profile_picture'
      },
      averageRating: {
        type: DataTypes.DECIMAL(2, 1),
        defaultValue: 0.0,
        field: 'average_rating'
      },
      totalRatings: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        field: 'total_ratings'
      }
    }, {
      tableName: 'users',
      sequelize,
      timestamps: true,
      underscored: true, // Use snake_case column names
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        beforeCreate: async (user) => {
          if (user.password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
          }
        },
        beforeUpdate: async (user) => {
          if (user.changed('password')) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
          }
        }
      }
    });
  }
}

module.exports = function (sequelize) {
  User.initialize(sequelize);
  return User;
}