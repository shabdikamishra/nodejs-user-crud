const express = require("express");
const {
  createUser,
   getUserByEmail,
  updateUserByEmail,
  deleteUserByEmail,
} = require("../controllers/userController");

const router = express.Router();

router.post("/", createUser);
router.get("/email/:email", getUserByEmail);
router.put("/email/:email", updateUserByEmail);
router.delete("/email/:email", deleteUserByEmail);
module.exports = router;
