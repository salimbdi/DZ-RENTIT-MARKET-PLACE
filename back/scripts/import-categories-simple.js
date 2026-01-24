/**
 * Simple script to import categories from CSV file using raw SQL
 */

const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const { Pool } = require('pg'); // Using postgres client directly
require('dotenv/config');

// Create a postgres pool connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DB_SSL === 'true' ? {
    rejectUnauthorized: false
  } : false
});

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
  const client = await pool.connect();
  
  try {
    console.log('🔍 Starting category import process...');
    
    // Path to the CSV file (in the root of the project)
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
    
    // Create a temporary map to store CSV ID to DB ID mapping
    const idMap = new Map();
    
    console.log('💾 Creating categories in database...');
    
    // First, insert all categories with null parentId temporarily
    for (const csvCat of rawCategories) {
      try {
        // Check if category already exists by name
        const existingResult = await client.query(
          'SELECT id FROM categories WHERE name = $1',
          [csvCat.name]
        );
        
        if (existingResult.rows.length > 0) {
          console.log(`🔄 Category '${csvCat.name}' already exists, skipping...`);
          idMap.set(csvCat.id, existingResult.rows[0].id);
          continue;
        }
        
        // Insert the category and get the generated ID
        const result = await client.query(
          'INSERT INTO categories (name, slug, description) VALUES ($1, $2, $3) RETURNING id',
          [csvCat.name, generateSlug(csvCat.name), `Category for ${csvCat.name}`]
        );
        
        idMap.set(csvCat.id, result.rows[0].id);
        console.log(`✅ Created category: ${csvCat.name} (${result.rows[0].id})`);
      } catch (error) {
        console.error(`❌ Error creating category '${csvCat.name}':`, error.message);
      }
    }
    
    // Now update parent relationships
    console.log('🔗 Updating parent relationships...');
    for (const csvCat of rawCategories) {
      if (csvCat.parentId && idMap.has(csvCat.parentId)) {
        try {
          const childId = idMap.get(csvCat.id);
          const parentId = idMap.get(csvCat.parentId);
          
          await client.query(
            'UPDATE categories SET parent_id = $1 WHERE id = $2',
            [parentId, childId]
          );
          
          console.log(`🔗 Set parent for ${csvCat.name} (${childId}) to ${parentId}`);
        } catch (error) {
          console.error(`❌ Error updating parent for '${csvCat.name}':`, error.message);
        }
      }
    }
    
    console.log('\n🎉 Category import process completed successfully!');
    
    // Summary query
    const countQuery = await client.query('SELECT COUNT(*) FROM categories');
    console.log(`📊 Total categories in database: ${countQuery.rows[0].count}`);
    
  } catch (error) {
    console.error('❌ Error during category import:', error);
    throw error;
  } finally {
    client.release(); // Release the client back to the pool
  }
}

// Run the import
importCategories()
  .then(async () => {
    console.log('\n✅ Category import completed successfully!');
    await pool.end(); // Close the connection pool
    process.exit(0);
  })
  .catch(async (error) => {
    console.error('\n💥 Category import failed:', error);
    await pool.end(); // Close the connection pool
    process.exit(1);
  });