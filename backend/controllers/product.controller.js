import { productModel } from "../models/product.model.js";
import { UserModel } from "../models/user.model.js";

export const createProductController = async (req, res)=>{
    try {
        let {
            productName,
            description,
            currency,
            amount,
            category,
            sizes,
            colors,
            images,
        } = req.body;

        if(
            !productName ||
            !description ||
            !currency ||
            !amount ||
            !category ||
            !sizes ||
            !colors ||
            !images 
        ) {
            return res.status(401).json({
                message: "All fields are required",
            })
        }

        let newproduct = await productModel.create({
            productName, 
            description,
            price: {
                currency,
                amount,
            },
            category,
            sizes,
            colors,
            images,
            user_id: req.user._id,
        })

        if(!newproduct){
            return res.status(400).json({
                message: "Something went wrong",
            })
        }

    await UserModel.findByIdAndUpdate(req.user._id , {
        $push: { products: newproduct._id }
    });

    
    
    return res.status(201).json({
        message: "Product created",
        product: newproduct,
    })

    } catch (error) {
        //this line print error in the terminal
        console.error("createProductController error:", error); 
        return res.status(500).json({
            message: "Internal server error",
            error,
        })
    }
};

export let getallproducts = async (req, res)=>{
        try {
            let allProducts = await productModel.find().populate("user_id");
            
            if(allProducts){
                return res.status(200).json({
                message: "All products fetched",
                products: allProducts,
            })
        }
        } catch (error) {
            return res.status(500).json({
            message: "Internal server error",
            error,
        })
        }
    };

export let getSingleproduct = async (req, res) =>{
        try {
            let product_id = req.params.product_id;

            if(!product_id){
                return res.status(404).json({
                    message: "Id not found"
                })
            }

            let product = await productModel.findById(product_id);

            if(!product){
                return res.status(404).json({
                    message: "Product not found"
                })
            }

            return res.status(200).json({
                message: "Product fetched",
                product
            })
        } catch (error) {
            return res.status(500).json({
            message: "Internal server error",
            error,
        })
        }
    };

export let updateproductController = async (req, res)=> {
    try {
        let product_id = req.params.product_id;

            if(!product_id){
                return res.status(404).json({
                    message: "Id not found"
                })
            }

        let {
            productName,
            description,
            currency,
            amount,
            category,
            sizes,
            colors,
            images,
        } = req.body;

        if(
            !productName ||
            !description ||
            !currency ||
            !amount ||
            !category ||
            !sizes ||
            !colors ||
            !images 
        ) {
            return res.status(401).json({
                message: "All fields are required",
            })
        }

        let updateProduct = await productModel.findByIdAndUpdate(
            product_id,
            {
            productName,
            description,
            price: {
            currency,
            amount,
            },
            category,
            sizes,
            colors,
            images,
            },{
                new: true,
            }
        );

        if(!updateProduct){
            return res.status(400).json({
                message: "Something went wrong"
            });
        }
        
        return res.status(200).json({
            message: "Product updated",
            product: updateProduct,
        })
    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error,
        })
    }
    };

export let deleteproductController = async (req, res)=>{
    try {
        let product_id = req.params.product_id;

            if(!product_id){
                return res.status(404).json({
                    message: "Id not found"
                })
            }
            
        let pro = await productModel.findByIdAndDelete(product_id);
        
        if(!pro){
            return res.status(400).json({
                message: "Something went wrong",
            })
        }

        return res.status(200).json({
            message: "Product Deleted",
        })

    } catch (error) {
        return res.status(500).json({
            message: "Internal server error",
            error,
        })
    }
    };