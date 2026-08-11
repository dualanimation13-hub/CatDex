const express = require('express');
const router = express.Router();
const catController = require('../controllers/catController');

router.get('/', catController.getCats);
router.post('/', catController.createCat);
router.get('/:id', catController.getCatById);
router.get('/user/:userId', catController.getUserCats);

module.exports = router;
