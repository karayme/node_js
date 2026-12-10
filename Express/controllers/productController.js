import { json } from "express";

//mock products database
const products =[
    {id: 1, productName: "A", price: 300, category: 'food'},
    {id: 2, productName: "B", price: 350, category: 'fashion'},
    {id: 3, productName: "C", price: 700, category: 'home'},
    {id: 4, productName: "D", price: 780, category: 'food'}
]

//return all products
export const getAllProducts = (req, res) =>{
   return res.json(products)
}

//get one product by id
export const getOneProduct = (req, res) =>{
    const { id } = req.params;
    const product = products.find((p) => p.id === Number(id));
    
    if(!product){
        return res.status(404).json({error: "product not found"});
    }

    return res.json(product)
    
}

//filtering products by category
export const filterProductsByCategory = (req, res) => {
    const { category } = req.querry;
    
    const filterByProducts = products.filter((p) => p.category === category)
    if(filterByProducts.length === 0){
        return res.status(404)>json({error: "no products in this category"})
    }

    return res.json(filterByProducts)
};

// adding a new product
export const add_product = (req, res) => {
    const {productName, price, category} = req.body;

    if(!productName || !price || !category){
        return res.status(404).json({error: "all fields are required"})
    }

    const newProduct = {
        id: products.length + 1,
        productName,
        price,
        category
    }

    products.push(newProduct);

    return res.status(201).json(products)

};

export const updateProduct = (req, res) => {
    const { id } = req.params;
    const product = products.find((p) => p.id === Number(id));
    const {productName, price, category} = req.body;

    product.productName = productName;
    product.price = price;
    product.category = category;

    return res.json(products)

}

export const deleteProduct = (req, res) => {
    const { id } = req.params;
    const productIndex = products.findIndex((p) => p.id === Number(id))
    if(!productIndex){
        return res.status(404).json({message: "product not found"})
    }


    const deleteProduct = products.splice(productIndex, 1)

    return res.json({
        message: "product deleted successfully",
        product: deleteProduct[0]
    })

}

