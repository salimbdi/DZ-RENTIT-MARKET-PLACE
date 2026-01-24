/**
 * Script to import categories from CSV file
 * Creates a hierarchical category structure from CSV data
 */

const fs = require('fs');
const path = require('path');
const csv = require('csv-parser'); // This will be added as dependency
const { Category } = require('../src/models');
require('dotenv/config');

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
    
    // Path to the CSV file
    const csvFilePath = path.join(__dirname, '../categories_sample.csv');
    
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
    
    // Clear existing categories (optional - uncomment if needed)
    // await Category.destroy({ where: {} });
    // console.log('🗑️  Existing categories cleared');
    
    // Process each category and create in database
    const importedCategories = [];
    const categoryMap = {}; // Map CSV ID to DB ID
    
    console.log('💾 Creating categories in database...');
    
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
        
        // Determine parent ID - convert from CSV ID to database ID
        let parentId = null;
        if (csvCat.parentId && categoryMap[csvCat.parentId]) {
          parentId = categoryMap[csvCat.parentId];
        } else if (csvCat.parentId && !categoryMap[csvCat.parentId]) {
          // Parent hasn't been created yet - find by name
          const parentCat = rawCategories.find(cat => cat.id === csvCat.parentId);
          if (parentCat) {
            const parentInDb = await Category.findOne({
              where: { name: parentCat.name }
            });
            if (parentInDb) {
              parentId = parentInDb.id;
            }
          }
        }
        
        // Create category
        const newCategory = await Category.create({
          name: csvCat.name,
          slug: generateSlug(csvCat.name),
          parentId: parentId,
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