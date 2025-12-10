import express from "express";
import {
  getProducts,
  getProduct,
  createProduct,
} from "../controllers/productController";
import { protect, restrictToAdmin } from "../middleware/auth";

const router = express.Router();

router
  .route("/")
  .get(protect, getProducts)
  .post(protect, restrictToAdmin, createProduct);

router.route("/:id").get(protect, getProduct);

export default router;
