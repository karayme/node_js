import express from "express"
import {
    getAllCategories,
    getOneCategoryById,
    getCategoryAndProducts,
    addNewCategory,
    updatingCategoryById
} from "../controllers/categoriesController.js"

const route = express.Router()

route.get("/allCategories", getAllCategories)
route.get("/oneCategory/:id", getOneCategoryById)
route.get("/categoryAndProducts/:id", getCategoryAndProducts)
route.post("/addNewCategory", addNewCategory)
route.put("/updatingCategory/:id", updatingCategoryById)
export default route