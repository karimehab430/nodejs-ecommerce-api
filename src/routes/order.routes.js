const router = require("express").Router();
const controller = require("../controllers/order.controller");
const auth = require("../middlewares/auth.middleware");
const role = require("../middlewares/role.middleware");

router.get("/me", auth, controller.getMyOrders);
router.post("/", auth, controller.createOrder);
router.post("/:id/cancel", auth, controller.cancelOrder);

router.get("/", auth, role("ADMIN"), controller.getAllOrders);
router.patch("/:id/status", auth, role("ADMIN"), controller.updateStatus);

module.exports = router;