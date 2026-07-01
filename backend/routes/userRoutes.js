const router = require("express").Router();
const userController = require("../controllers/userController");

router.post("/register", userController.createUser);
router.delete("/:id/delete", userController.deleteUser);
router.post("/:id/changePassword", userController.changePassword);
router.get("/:id", userController.getUserById);

module.exports = router;
