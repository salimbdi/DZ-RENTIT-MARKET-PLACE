// team-project-PROJET_GL/back/src/controllers/productController.js

const { supabase } = require('../config/supabase');

exports.createProduct = async (req, res) => {
  try {
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const { title, description, price, price_unit, location, category_id, images } = req.body;

    // Log received data for debugging
    console.log('Creating product with data:', {
      userId,
      title,
      description,
      price,
      category_id,
      hasImages: !!images,
      imageCount: images?.length || 0
    });

    // Validate required fields
    if (!title || !description || price === undefined || price === null) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: title, description, and price are required'
      });
    }

    // Prepare product data
    const productData = {
      owner_id: userId,
      title: title.trim(),
      description: description?.trim() || '',
      price: parseFloat(price),
      price_unit: price_unit || 'per day',
      location: location?.trim() || '',
      rental_status: 'ACTIVE'
    };

    // Only add category_id if it's provided and not empty
    // Validate UUID format before adding
    if (category_id && category_id.trim() !== '') {
      // UUID format validation (e.g., 550e8400-e29b-41d4-a716-446655440000)
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
      if (uuidRegex.test(category_id.trim())) {
        productData.category_id = category_id.trim();
      } else {
        console.warn('Invalid UUID format for category_id:', category_id);
        // Don't add invalid UUID - product will be created without category
      }
    }

    // إنشاء المنتج - Supabase سينشئ product_id تلقائياً
    const { data: product, error: productError } = await supabase
      .from('products')
      .insert(productData)
      .select()
      .single();

    if (productError) {
      console.error('Supabase product creation error:', productError);
      return res.status(400).json({
        success: false,
        message: 'Failed to create product',
        error: productError.message,
        details: productError
      });
    }

    // إضافة الصور - استخدام product_id بدلاً من id
    if (images && images.length > 0) {
      // Filter out blob URLs (local previews) - only save actual URLs
      const validImageUrls = images.filter(url => 
        url && typeof url === 'string' && (url.startsWith('http') || url.startsWith('/'))
      );

      if (validImageUrls.length > 0) {
        const photos = validImageUrls.map((url, index) => ({
          product_id: product.product_id, // استخدام product_id
          url: url,
          ordering: index
        }));

        const { error: photosError } = await supabase
          .from('product_photos')
          .insert(photos);

        if (photosError) {
          console.error('Error inserting photos:', photosError);
          // Don't fail the entire request if photos fail, but log it
        }
      }
    }

    // جلب المنتج مع الصور
    const { data: productWithPhotos } = await supabase
      .from('products')
      .select(`
        *,
        product_photos (*),
        owner:users!products_owner_id_fkey (id, first_name, last_name, email, profile_picture, average_rating),
        category:categories (*)
      `)
      .eq('product_id', product.product_id) // استخدام product_id
      .single();

    // تسجيل في audit_logs (non-blocking)
    try {
      await supabase.from('audit_logs').insert({
        actor_id: userId,
        action: 'CREATE_PRODUCT',
        data: { product_id: product.product_id },
        product_id: product.product_id // استخدام product_id
      });
    } catch (auditError) {
      console.error('Error logging audit:', auditError);
      // Don't fail the request if audit logging fails
    }

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: { product: productWithPhotos || product }
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create product',
      error: error.message || 'Unknown error occurred'
    });
  }
};

// جلب جميع المنتجات
exports.getAllProducts = async (req, res) => {
  try {
    const { category_id, owner_id, status } = req.query;
    
    let query = supabase
      .from('products')
      .select(`
        *,
        product_photos (*),
        owner:users!products_owner_id_fkey (id, first_name, last_name, email, profile_picture, average_rating),
        category:categories (*)
      `)
      .order('created_at', { ascending: false });

    if (category_id) query = query.eq('category_id', category_id);
    if (owner_id) query = query.eq('owner_id', owner_id);
    if (status) query = query.eq('rental_status', status);

    const { data: products, error } = await query;

    if (error) throw error;

    res.status(200).json({
      success: true,
      data: { products }
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get products',
      error: error.message
    });
  }
};

// Get current user's products (My Items)
exports.getMyProducts = async (req, res) => {
  try {
    const userId = req.userId;
    
    const { data: products, error } = await supabase
      .from('products')
      .select(`
        *,
        product_photos (*),
        owner:users!products_owner_id_fkey (id, first_name, last_name, email, profile_picture, average_rating),
        category:categories (*)
      `)
      .eq('owner_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.status(200).json({
      success: true,
      data: { products }
    });
  } catch (error) {
    console.error('Get my products error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get my products',
      error: error.message
    });
  }
};

// جلب منتج واحد
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params; // الـ id في URL هو product_id

    const { data: product, error } = await supabase
      .from('products')
      .select(`
        *,
        product_photos (*),
        owner:users!products_owner_id_fkey (id, first_name, last_name, email, profile_picture, average_rating),
        category:categories (*)
      `)
      .eq('product_id', id) // استخدام product_id
      .single();

    if (error) throw error;
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    res.status(200).json({
      success: true,
      data: { product }
    });
  } catch (error) {
    console.error('Get product error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get product',
      error: error.message
    });
  }
};

// تحديث منتج
exports.updateProduct = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params; // الـ id في URL هو product_id
    const updateData = req.body;

    // التحقق من أن المستخدم هو المالك
    const { data: product } = await supabase
      .from('products')
      .select('owner_id')
      .eq('product_id', id) // استخدام product_id
      .single();

    if (!product || product.owner_id !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to update this product'
      });
    }

    const { data: updatedProduct, error } = await supabase
      .from('products')
      .update({
        ...updateData,
        updated_at: new Date().toISOString()
      })
      .eq('product_id', id) // استخدام product_id
      .select()
      .single();

    if (error) throw error;

    // تسجيل في audit_logs
    await supabase.from('audit_logs').insert({
      actor_id: userId,
      action: 'UPDATE_PRODUCT',
      data: { product_id: id, changes: updateData },
      product_id: id
    });

    res.status(200).json({
      success: true,
      data: { product: updatedProduct }
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update product',
      error: error.message
    });
  }
};

// حذف منتج
exports.deleteProduct = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params; // الـ id في URL هو product_id

    // التحقق من أن المستخدم هو المالك
    const { data: product } = await supabase
      .from('products')
      .select('owner_id')
      .eq('product_id', id) // استخدام product_id
      .single();

    if (!product || product.owner_id !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this product'
      });
    }

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('product_id', id); // استخدام product_id

    if (error) throw error;

    // تسجيل في audit_logs
    await supabase.from('audit_logs').insert({
      actor_id: userId,
      action: 'DELETE_PRODUCT',
      data: { product_id: id },
      product_id: id
    });

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete product',
      error: error.message
    });
  }
};

// جلب جميع الفئات
exports.getAllCategories = async (req, res) => {
  try {
    const { data: categories, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true });

    if (error) throw error;

    res.status(200).json({
      success: true,
      data: { categories: categories || [] }
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get categories',
      error: error.message
    });
  }
};