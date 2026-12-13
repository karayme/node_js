import database from "../Db/database.js";

const categories = database.categories;
const products = database.products

// getting all the categories
export const getAllCategories = (req, res) => {
    return res.status(200).json(categories)
}

//getting one category by id
export const getOneCategoryById = (req, res) => {
    const { id } = req.params
    const category = categories.find((c) => c.id === Number(id))
    if(!category){
        return res.status(404).json({error: "category not found"})
    }

    return res.status(200).json(category)
}
//adding new category
export const addNewCategory = (req, res) => {
    const {category_name} = req.body
    if(!category_name){
        return res.status(404).json({error: "all fields are required"})
    }

    const newCategory ={
        id: categories.length + 1,
        category_name
    }

    categories.push(newCategory)

    return res.status(201).json(categories)
}

//getting one category and products in that category
export const getCategoryAndProducts = (req, res) => {
    //first we find the category
    const { id } = req.params
    const category = categories.find((c) => c.id === Number(id))
    if(!category){
        return res.status(404).json({error: "category not found"})
    }

    //find proctucts of the passed category
    const categoryPoducts = products.filter((products) => products.category === category.category_name)
    if(!categoryPoducts){
        return res.json({message: "no products added yet"})
    }

    //create object to hold the category and it's products
    const categoryPoductsObject = {
        category,
        categoryPoducts
    }

    return res.status(200).json(categoryPoductsObject)

}

//updating a category and it's products
export const updatingCategoryById = (req, res) => {
    const { id } = req.params
    const updateCategory = categories.find((c) => c.id === Number(id))
    if(!updateCategory){
        return res.status(404).json({error: "inavilid category to update"})
    }

    const {category_name} = req.body

    updateCategory.category_name = category_name

    return res.status(200).json(categories)

}



