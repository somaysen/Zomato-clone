const userModel = require('../models/user.model');
const foodPartnerModel = require('../models/foodpartner.model')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//user authitication api controllers
async function registerUser(req, res) {

   try {
     const { fullName, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        email
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "User already exists"
        })
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashedPassword
    })

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            _id: user._id,
            email: user.email,
            fullName: user.fullName
        }
    })
    
   } catch (error) {
    console.log("error in register ==>",error);
   }

}

async function loginUser(req, res) {

   try {
    
     const {email,password} = req.body;

    const user = await userModel.findOne({
        email
    })

    if(!user){
        return res.status(400).json({
            message:"invalid email or password"
        })
    }

    const isPassswordValid  = await bcrypt.compare(password,user.password)

    if(!isPassswordValid){
        return res.status(400).json({
            message: "invalid email or password"
        })
    }

    const token = jwt.sign({
        id:user._id,
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(200).json({
        message:"user login in successfully ",
        user:{
            _id: user._id,
            email:user.email,
            fullName:user.fullName
        }
    })


   } catch (error) {
    console.log("error in login ==>",error)
   }

}

function logoutUser(req, res) {
    res.clearCookie("token");   
    res.status(200).json({
        message: "User logged out"
    });
}

//foodpartner authiticaton api controllers

async function registerFoodPartner(req,res) {

    try {
        
    const {name,email,password,phone,address,contactName} = req.body;

    const isAccountAlreadyEXists = await foodPartnerModel.findOne({email})

    if(isAccountAlreadyEXists){
        return res.status(400).json({
            message:"food partner account already exists "
        })
    }

    const hashedPassword = await bcrypt.hash(password,10)
    
    const foodpartner =  await foodPartnerModel.create({
        name,
        email,
        password:hashedPassword,
        phone,
        address,
        contactName,
    })

    const token = jwt.sign({
        id:foodpartner._id,
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"Food partner register successfully",
        foodpartner:{
            _id: foodpartner._id,
            email:foodpartner.email,
            name:foodpartner.name,
            contactName:foodpartner.contactName,
            phone:foodpartner.phone,
            address:foodpartner.address
        }
    })
        
    } catch (error) {
        console.log("error in foodregister ==>",error)
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

async function loginFoodPartner(req, res) {
  try {
    const { email, password } = req.body;

    const foodPartner = await foodPartnerModel.findOne({ email });

    if (!foodPartner) {
      return res.status(404).json({
        message: "Food partner not found",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: foodPartner._id },
      process.env.JWT_SECRET
    );

    res.cookie("token", token);

    return res.status(200).json({
      message: "Food partner logged in successfully",
      foodPartner: {
        _id: foodPartner._id,
        email: foodPartner.email,
        fullName: foodPartner.fullName,
      },
      token, // optional: send token in response too
    });
  } catch (error) {
    console.error("Error in foodPartner login:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

function logoutFoodpartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Food partner logged out"
    });
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    registerFoodPartner,
    loginFoodPartner,
    logoutFoodpartner
}
