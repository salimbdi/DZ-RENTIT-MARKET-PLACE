const { Category } = require('../models');

/**
 * Get all categories (with hierarchy)
 */
exports.getCategories = async (req, res) => {
  try {
    // Get all categories
    const allCategories = await Category.findAll({
      order: [['orderIndex', 'ASC'], ['name', 'ASC']]
    });

    // Build the tree structure
    const buildTree = (categories, parentId = null) => {
      return categories
        .filter(cat => cat.parentId === parentId)
        .map(cat => ({
          id: cat.id,
          name: cat.name,
          slug: cat.slug,
          description: cat.description,
          icon: cat.icon,
          orderIndex: cat.orderIndex,
          children: buildTree(categories, cat.id)
        }));
    };

    const categoryTree = buildTree(allCategories);

    res.status(200).json({
      success: true,
      data: { categories: categoryTree }
    });

  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during categories retrieval',
      error: error.message
    });
  }
};

/**
 * Get a flat list of categories
 */
exports.getCategoriesFlat = async (req, res) => {
  try {
    const categories = await Category.findAll({
      attributes: ['id', 'name', 'slug', 'description', 'parentId', 'icon', 'orderIndex'],
      order: [['orderIndex', 'ASC'], ['name', 'ASC']]
    });

    res.status(200).json({
      success: true,
      data: { categories }
    });

  } catch (error) {
    console.error('Get categories flat error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during categories retrieval',
      error: error.message
    });
  }
};