const express = require('express');
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getMyProducts,
  getAllCategories
} = require('../controllers/productController');
const { authenticateToken } = require('../middlewares/authMiddleware');

const router = express.Router();
// جميع الفئات
router.get('/categories', getAllCategories);

router.post('/',authenticateToken ,  createProduct);
// جميع المنتجات (عام)
router.get('/', getAllProducts);

// Get current user's products (My Items) - requires authentication
router.get('/my-items', authenticateToken, getMyProducts);

// منتج واحد
router.get('/:id', getProductById);

// تحديث منتج (يتطلب تسجيل دخول + أن يكون المالك)
router.put('/:id', authenticateToken, updateProduct);

// حذف منتج (يتطلب تسجيل دخول + أن يكون المالك)
router.delete('/:id', authenticateToken, deleteProduct);

module.exports = router;