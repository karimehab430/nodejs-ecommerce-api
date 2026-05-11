const router = require("express").Router();
const productController = require("../controllers/product.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const roleMiddleware = require("../middlewares/role.middleware");
const { createProductSchema, updateProductSchema, idParamSchema } = require("../validators/product.schema");
const validate = require("../middlewares/validate.middleware");


router.get("/", productController.getProducts);
router.get("/:id", validate(idParamSchema, "params"), productController.getProduct);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  validate(createProductSchema),
  productController.createProduct,
);
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  validate(idParamSchema, "params"),
  productController.deleteProduct,
);
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  validate(idParamSchema, "params"),
  validate(updateProductSchema),
  productController.updateProduct,
);

module.exports = router;
