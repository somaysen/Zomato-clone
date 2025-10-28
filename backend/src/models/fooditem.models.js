const mongoose = require("mongoose")

const fooditemSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    video:{
        type:String,
        required:true
    },
    discription: {
        type:String
    },
    foodPartner:{
        type: mongoose.Schema.ObjectId,
        ref:"foodpartner"
    }
})

const foodModel = mongoose.model("food",fooditemSchema)

module.exports = foodModel;