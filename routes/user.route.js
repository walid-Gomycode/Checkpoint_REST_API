const express = require("express");

const { addUser, getAllUsers, getUserById, deleteUserById, updateUserById } = require("../controller/user.controller");  //// import the controller function

const router = express.Router();

router.post("/add", addUser);
router.get("/all", getAllUsers);
/// les routes dynamiques sont placées toujours apres les routes statiques
router.get("/:id", getUserById);  
router.delete("/:id", deleteUserById);
router.put("/:id", updateUserById);

module.exports = router;