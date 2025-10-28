const express = require("express");
const foodController = require("../controllers/food.controller")
const authMiddleware = require("../middlewares/auth.middleware")
const router = express.Router();
const multer = require('multer')

const upload = multer({
    storage: multer.memoryStorage(),
}) 

router.post('/create',authMiddleware.authFoodPartnerMiddleware,upload.single("video"),foodController.createFood);
router.get('/view',authMiddleware.authUserMiddleware,foodController.getfoodItems)


module.exports = router