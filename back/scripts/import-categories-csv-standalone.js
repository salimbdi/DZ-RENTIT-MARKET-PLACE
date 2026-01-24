/**
 * Standalone script to import categories from CSV file
 * Creates a hierarchical category structure from CSV data
 */

const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { Sequelize } = require('sequelize');
require('dotenv/config');

// Create a standalone database connection for category import
const sequelize = new Sequelize(
  process.env.DATABASE_URL,
  {
    dialect: 'postgres',
    logging: false,
    pool: {
      max: 5,
      min: 1,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Import models
const Category = require('./src/models/Category')(sequelize);

// Parse CSV and create hierarchical categories
async function importCategoriesFromCSV(csvFilePath) {
  const categories = [];

  // Read and parse CSV file
  return new Promise((resolve, reject) => {
    fs.createReadStream(csvFilePath)
      .pipe(csv({ separator: ',' }))
      .on('data', (row) => {
        // Convert row to normalized object
        const category = {
          id: row.ID?.trim() || row.Id?.trim() || row.id?.trim(),
          name: row.Nom?.trim() || row.Name?.trim() || row.name?.trim(),
          parentId: row.ID_Parent?.trim() || row.ParentId?.trim() || row.parentId?.trim() || null
        };
        
        if (category.id && category.name) {
          categories.push(category);
        }
      })
      .on('end', () => {
        resolve(categories);
      })
      .on('error', (error) => {
        reject(error);
      });
  });
}

// Generate slug from name
function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}

// Main import function
async function importCategories() {
  try {
    console.log('🔍 Starting category import process...');
    
    // Authenticate database connection
    await sequelize.authenticate();
    console.log('✅ Database connection established');
    
    // Sync just the Category model
    await Category.sync();
    console.log('✅ Category table synchronized');
    
    // Path to the CSV file
    const csvFilePath = path.join(__dirname, './categories_sample.csv');
    
    // Check if CSV file exists
    if (!fs.existsSync(csvFilePath)) {
      console.error('❌ CSV file not found:', csvFilePath);
      console.log('📋 Please make sure the categories CSV file exists at the specified path');
      process.exit(1);
    }
    
    console.log('📊 Reading categories from CSV file...');
    
    // Import categories from CSV
    const rawCategories = await importCategoriesFromCSV(csvFilePath);
    console.log(`✅ Found ${rawCategories.length} categories in CSV file`);
    
    if (rawCategories.length === 0) {
      console.log('⚠️  No categories found in CSV file. Nothing to import.');
      return;
    }
    
    // Process each category and create in database
    const importedCategories = [];
    const categoryMap = {}; // Map CSV ID to DB ID
    
    console.log('💾 Creating categories in database...');
    
    // First, create all categories with null parents to avoid dependency issues
    for (const csvCat of rawCategories) {
      try {
        // Check if category already exists by name
        let existingCategory = await Category.findOne({
          where: { name: csvCat.name }
        });
        
        if (existingCategory) {
          console.log(`🔄 Category '${csvCat.name}' already exists, skipping...`);
          
          // Store in map for parent-child reference resolution
          categoryMap[csvCat.id] = existingCategory.id;
          importedCategories.push(existingCategory);
          continue;
        }
        
        // Create category with temporary null parent
        const newCategory = await Category.create({
          name: csvCat.name,
          slug: generateSlug(csvCat.name),
          parentId: null, // Will be updated later
          description: `Category for ${csvCat.name}`
        });
        
        // Store mapping of CSV ID to DB ID
        categoryMap[csvCat.id] = newCategory.id;
        importedCategories.push(newCategory);
        
        console.log(`✅ Created category: ${newCategory.name} (${newCategory.id})`);
      } catch (error) {
        console.error(`❌ Error creating category '${csvCat.name}':`, error.message);
      }
    }
    
    // Now update parent IDs
    console.log('🔗 Updating parent relationships...');
    for (const csvCat of rawCategories) {
      if (csvCat.parentId && categoryMap[csvCat.parentId]) {
        try {
          await Category.update(
            { parentId: categoryMap[csvCat.parentId] },
            { where: { id: categoryMap[csvCat.id] } }
          );
          console.log(`🔗 Set parent for ${csvCat.name} to ${csvCat.parentId}`);
        } catch (error) {
          console.error(`❌ Error updating parent for '${csvCat.name}':`, error.message);
        }
      }
    }
    
    console.log(`\n🎉 Successfully imported ${importedCategories.length} categories!`);
    
    // Show summary
    const allCategories = await Category.findAll({ order: [['name', 'ASC']] });
    console.log(`📊 Total categories in database: ${allCategories.length}`);
    
    // Show hierarchy
    console.log('\n📋 Categories Hierarchy:');
    await displayHierarchy(null, 0);
    
  } catch (error) {
    console.error('❌ Error during category import:', error);
    process.exit(1);
  } finally {
    await sequelize.close(); // Close connection
  }
}

// Helper function to display category hierarchy
async function displayHierarchy(parentId, depth) {
  const indent = '  '.repeat(depth);
  const categories = await Category.findAll({
    where: { parentId: parentId },
    order: [['name', 'ASC']]
  });
  
  for (const category of categories) {
    console.log(`${indent}├── ${category.name} (${category.id})`);
    await displayHierarchy(category.id, depth + 1);
  }
}

// Run the import
if (require.main === module) {
  importCategories()
    .then(() => {
      console.log('\n✅ Category import process completed successfully!');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n💥 Category import failed:', error);
      process.exit(1);
    });
}

module.exports = { importCategoriesFromCSV, importCategories };