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
      googleId: {
        type: DataTypes.STRING,
        allowNull: true,
        unique: true , 
          field: 'googleId'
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
        allowNull: false
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false , 
         field: 'first_name'
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: false , 
        field: 'last_name'
      },
      role: {
        type: DataTypes.STRING,
        allowNull: false,
          defaultValue: "user"
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true ,
        field: 'phone_number'
      },
      isEmailVerified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false , 
        field: 'is_email_verified'
      },
      profilePicture: {
        type: DataTypes.STRING,
        allowNull: true , 
        field: 'profile_picture'
      },
      averageRating: {
        type: DataTypes.DECIMAL(2, 1),
        defaultValue: 0.0 , 
         field: 'average_rating'
      },
      totalRatings: {
        type: DataTypes.INTEGER,
        defaultValue: 0 , 
         field: 'total_ratings'
      }
    }, {
      tableName: 'users',
      sequelize, // passing the sequelize instance
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        beforeCreate: async (user) => {
          // Only hash password if it exists and user is not using Google OAuth
          if (user.password && !user.googleId) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
          } else if (user.googleId && !user.password) {
            // For Google users, generate a random password
            const randomPassword = require('crypto').randomBytes(32).toString('hex');
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(randomPassword, salt);
          }
        },
        beforeUpdate: async (user) => {
          // Only hash password if it's being changed and user is not using Google OAuth
          if (user.changed('password') && user.password && !user.googleId) {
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