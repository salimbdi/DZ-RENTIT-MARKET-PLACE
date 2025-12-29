const { sequelize } = require("./src/config/database")
const { User } = require("./src/models")
const bcrypt = require("bcrypt")
require("dotenv/config")

const createTestAccount = async () => {
  try {
    console.log("Connecting to database...")
    await sequelize.authenticate()
    console.log("✅ Database connected")

    const existingUser = await User.findOne({
      where: { email: "test@example.com" },
    })

    if (existingUser) {
      console.log("Deleting existing test account...")
      await existingUser.destroy()
      console.log("✅ Old test account deleted")
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash("Test123456", salt)

    console.log("Creating new test account...")
    const testUser = await User.create(
      {
        email: "test@example.com",
        password: hashedPassword,
        firstName: "Test",
        lastName: "User",
        phoneNumber: "+1234567890",
        isEmailVerified: true,
        role: "user",
      },
      {
        hooks: false, // Disable hooks to prevent double hashing
      },
    )

    console.log("✅ Test account created successfully!")
    console.log("")
    console.log("📧 Email: test@example.com")
    console.log("🔐 Password: Test123456")
    console.log("")
    console.log("Use these credentials to login at http://localhost:5173/login")

    await sequelize.close()
  } catch (error) {
    console.error("❌ Error creating test account:", error.message)
    console.error(error)
    process.exit(1)
  }
}

createTestAccount()
