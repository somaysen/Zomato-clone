const mongoose = require('mongoose')

const foodPartnerSchema = new mongoose.Schema({
    name: {
        type: String,
        required:true
    },
    contactName:{
        type: String,
        required: true
    },
    phone:{
        type: String,
        required: true,
        minlength:10,
        maxlength:10
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
        minlength:8
    }
})

const foodPartnerModel = mongoose.model("foodpartner",foodPartnerSchema);

module.exports = foodPartnerModel;