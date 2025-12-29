const { DataTypes, Model } = require("sequelize")
const bcrypt = require("bcrypt")

class User extends Model {
  // Method to compare password
  async comparePassword(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password)
  }

  static initialize(sequelize) {
    this.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        email: {
          type: DataTypes.STRING,
          allowNull: false,
          unique: true,
          validate: {
            isEmail: true,
          },
        },
        password: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        firstName: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        lastName: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        role: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        phoneNumber: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        isEmailVerified: {
          type: DataTypes.BOOLEAN,
          defaultValue: false,
        },
        profilePicture: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        averageRating: {
          type: DataTypes.DECIMAL(2, 1),
          defaultValue: 0.0,
        },
        totalRatings: {
          type: DataTypes.INTEGER,
          defaultValue: 0,
        },
      },
      {
        tableName: "users",
        sequelize, // passing the sequelize instance
        timestamps: true,
        hooks: {
          beforeCreate: async (user) => {
            if (user.password) {
              const salt = await bcrypt.genSalt(10)
              user.password = await bcrypt.hash(user.password, salt)
            }
          },
          beforeUpdate: async (user) => {
            // Only hash password if it's being changed
            if (user.changed("password") && user.password) {
              const salt = await bcrypt.genSalt(10)
              user.password = await bcrypt.hash(user.password, salt)
            }
          },
        },
      },
    )
  }
}

module.exports = (sequelize) => {
  User.initialize(sequelize)
  return User
}
