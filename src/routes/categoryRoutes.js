const express = require('express');
const CategoryController = require('../controllers/categoryController');
const { authenticateToken, authorizeRoles } = require('../middlewares/authMiddleware');
const {
  categoryCreateValidator,
  categoryUpdateValidator,
  idParamValidator,
} = require('../validators');

const router = express.Router();

// Public read routes: guests and authenticated users can view categories for storefront navigation
router.get('/', CategoryController.getAll);
router.get('/:id', idParamValidator, CategoryController.getById);

// Write routes: admin and manager can create/update; admin can delete
router.post(
  '/',
  authenticateToken,
  authorizeRoles('admin', 'manager'),
  categoryCreateValidator,
  CategoryController.create
);

router.put(
  '/:id',
  authenticateToken,
  authorizeRoles('admin', 'manager'),
  categoryUpdateValidator,
  CategoryController.update
);

router.delete(
  '/:id',
  authenticateToken,
  authorizeRoles('admin'),
  idParamValidator,
  CategoryController.delete
);

module.exports = router;
