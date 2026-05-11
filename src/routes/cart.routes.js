const router = require("express").Router();
const controller = require("../controllers/cart.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/", auth, controller.getCart);
router.post("/", auth, controller.addToCart);
router.delete("/:id", auth, controller.removeFromCart);
router.delete("/", auth, controller.clearCart);

module.exports = router;
