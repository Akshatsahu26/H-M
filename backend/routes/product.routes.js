import express from "express"
import {createProductController, deleteproductController, getallproducts, getSingleproduct, updateproductController} from "../controllers/product.controller.js"

import { authMiddleware } from "../middleware/auth.middleware.js";

export const router = express.Router();

router.post("/create",authMiddleware, createProductController);
router.get("/", getallproducts);
router.get("/:product_id", getSingleproduct);
router.put("/update/:product_id",authMiddleware, updateproductController);
router.delete("/delete/:product_id", authMiddleware, deleteproductController );