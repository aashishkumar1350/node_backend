const userModel = require('../models/user.model')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken');

async function RegisteredUser(req, res){
    const {fullName, email, password} = req.body;

    const isUserAlreadyExist = await userModel.findOne({
        email
    })

    if(isUserAlreadyExist){
        return res.status(400).json({
            message : "User already exist"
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

    res.cookie("token", token);

    res.status(201).json({
        message:"User Registered Successfully",

        user: {
            _id : user._id,
            email : user.email,
            fullName : user.fullName
        }
    })
}
 
async function loginUser(req, res){

    const {email, password} = req.body;

    const user = await userModel.findOne({
        email // jiske basis par find kar rhe ho wo aata hai isme
    }).select("+password") // password ko explicitly select karna padta hai kyuki schema me select false tha

    console.log("DB passworsd:", user.password);

    if(!user){
        return res.status(400).json({
            message:"Invalid Username or Password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid Username or Password"
        })
    }

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET)

    res.cookie("token", token)
    
    res.status(200).json({
        message: "User logged in successfully",

        user :{
            _id: user._id,
            email: user.email,
            fullName : user.fullName
        }
    })
    
}

module.exports = {
    RegisteredUser,
    loginUser
}