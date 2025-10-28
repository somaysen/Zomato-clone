const foodPartnerModel = require('../models/foodpartner.model')
const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model")

async function authFoodPartnerMiddleware(req,res,next){

    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Plese login first"
        })
    }

    try {

        const decoded = jwt.verify(token,process.env.jwt_Secret)

        const foodpartner = await foodPartnerModel.findById(decoded.id)

        req.foodpartner= foodpartner;
        next()
        
    } catch (error) {
        
        return res.status(401).json({
            message:"Invalid token"
        })
    }

}

async function authUserMiddleware(req,res,next) {
    
    try {
        const token = req.cookies.token;

        if(!token){
            return res.status(404).json({
                message:"token not found",
            });
        };

        const decoded =  jwt.verify(token, process.env.jwt_Secret);

        const user = await userModel.findById(decoded.id);

        req.user = user;

        next()

    } catch (error) {
        console.log("error",error)
        return res.status(500).json({
            message:"Internal Server error",
            error:error
        });
    };

}

module.exports = {
    authFoodPartnerMiddleware,
    authUserMiddleware
}