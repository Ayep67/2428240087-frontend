const express = require('express');
const router = express.Router();
const c = require('../controllers/kategoriController');
const authenticate = require('../middlewares/authenticate');
const authorizeRole = require('../middlewares/authorizeRole');

router.get('/', c.getAll);
router.post('/', authenticate, c.create);
router.put('/:id', authenticate, c.update);
router.delete('/:id', authenticate, authorizeRole('admin'), c.remove);

module.exports = router;