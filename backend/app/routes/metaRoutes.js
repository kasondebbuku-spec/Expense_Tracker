const router = require('express').Router();
const metaController = require('../controllers/metaController');

router.get('/categories', metaController.categories);

module.exports = router;
