const express = require('express');
const {
    createUser,
    getAllUsers,
    getUserBYID,
    deleteUser,
    UpdateUser
} = require('../controller/userController');
const validator = require('../validator/userValidator.js')
const router = express.Router();

router.post("/user" , validator,createUser);
router.get("/user" , getAllUsers);
router.get("/user/:id", getUserBYID)
router.put("/user/:id", validator,UpdateUser)
router.delete("/user/:id", deleteUser)

module.exports = router;