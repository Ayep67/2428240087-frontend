const express = require('express');
const produkController = require('../controllers/produkController');
const authenticate = require('../middlewares/authenticate');
const authorizeRole = require('../middlewares/authorizeRole');

const router = express.Router();
router.get('/', produkController.getAll);
router.get('/:id', produkController.getById);
router.post('/', authenticate, produkController.create);
router.put('/:id', authenticate, produkController.update);
router.delete('/:id', authenticate, authorizeRole('admin'), produkController.remove);

module.exports = router;
