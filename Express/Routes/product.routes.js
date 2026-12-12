import express from "express";
import {getAllProducts, getOneProduct, 
    filterProductsByCategory, add_product,
    updateProduct, deleteProduct
} from "../controllers/productController.js"

const route = express.Router();

 route.get("/allProducts", getAllProducts)
 route.get("/:id", getOneProduct)
 route.get("/", filterProductsByCategory)
 route.post("/addProduct", add_product)
 route.put("/updateProduct/:id", updateProduct)
 route.delete("/deleteProduct/:id", deleteProduct)

 export default route; 

