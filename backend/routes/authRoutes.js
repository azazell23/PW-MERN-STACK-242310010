const router = require("express").Router();
const userController = require("../controllers/userController");

router.post("/login", userController.loginUser);
router.post("/verifyAccess", userController.verifyAccess);

module.exports = router;
