const express = require('express');
const router = express.Router();
const c = require('../controllers/kategoriController');
const authenticate = require('../middlewares/authenticate');
const authorizeRole = require('../middlewares/authorizeRole');

router.get('/', c.getAll);
router.post('/', authenticate, authorizeRole('admin'), c.create);

module.exports = router;