const foodModel =  require('../models/fooditem.models')
const cloudService = require('../services/cloud.service')
const {v4:uuid} = require('uuid')

async function createFood(req,res) {
    try {

        const {name,discription} = req.body;

        if(!name || !discription){
            return res.status(404).json({
                message:"all files in a reqvired",
            });
        };

        if(!req.file){
            return res.status(400).json({
                message:"file are reqvired",
            });
        };

        const fileUploadResult = await cloudService.uploadFile(req.file.buffer,uuid())

        const fooditem = await foodModel.create({
            name,
            discription,
            video: fileUploadResult.url,
            foodPartner:req.foodPartner?._id
        })

        return res.status(201).json({
            message:"food create successfully",
            food:fooditem
        })

        
    } catch (error) {
        console.log("error",error)
        return res.status(500).json({
            message:"Internal Server error",
            error:error
        });
    };

};

async function getfoodItems(req,res) {
    try {
        const fooditem = await foodModel.find({})

        res.status(200).json({
            message:"food data is fatched",
            fooditem
        })

    } catch (error) {
         console.log("error",error)
        return res.status(500).json({
            message:"food data fatched error",
            error:error
        });
    }
}


module.exports= {
    createFood,
    getfoodItems
}