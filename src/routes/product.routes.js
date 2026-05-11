const router = require("express").Router();
const productController = require("../controllers/product.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");

router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  productController.createProduct,
);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  productController.deleteProduct,
);
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  productController.updateProduct,
);

module.exports = router;
