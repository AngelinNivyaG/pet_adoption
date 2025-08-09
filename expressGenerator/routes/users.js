var express = require('express');
var router = express.Router();
const nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

// Email setup
const transport = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: "angelinnivya2004@gmail.com",
        pass: "qvxp igun toud ujco" // app password
    }
});

// Signup route
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        // Generate activation token using JWT
        const activationToken = jwt.sign({ email }, process.env.JWT_SECRET_KEY, { expiresIn: '10m' });

        // Send activation email
        const mailOptions = {
            from: "angelinnivya2004@gmail.com",
            to: email,
            subject: "Verify your mail from app name",
            html: `
                <h1>Welcome ${name}</h1>
                <p>Please verify your email</p>
                <a href="http://localhost:3000/users/activate/${activationToken}">Click here to activate</a>
            `
        };

        transport.sendMail(mailOptions, async (err, info) => {
            if (err) {
                console.error("Error while sending mail:", err);
                return res.status(400).json({ message: "Can't send activation link" });
            }

            // Save hashed password and token in DB
            const hashedPassword = await bcrypt.hash(password, 10);
            const user = new User({
                name,
                email,
                password: hashedPassword,
                activationToken,
                isActivated: false
            });
            await user.save();

            res.status(200).json({ message: "Activation mail sent and user saved successfully" });
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }
});

// Activation route
router.get('/activate/:activationToken', async (req, res) => {
    try {
        const { activationToken } = req.params;

        // Verify token
        const decoded = jwt.verify(activationToken, process.env.JWT_SECRET_KEY);

        // Find and activate user
        const user = await User.findOneAndUpdate(
            { email: decoded.email, activationToken },
            {
                $set: {
                    isActivated: true,
                    activationToken: null
                }
            },
            { new: true }
        );

        if (!user) {
            return res.status(400).json({ message: "Activation failed or token already used" });
        }

        res.status(200).json({ message: "Account activated successfully" });

    } catch (err) {
        console.error(err);
        if (err.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Activation link expired" });
        }
        res.status(500).json({ message: "Internal server error" });
    }
});

module.exports = router;







// const express=require('express')
// const User=require('../models/user')
// const router=express.Router()
// router.post('/post',async(req,res)=>{
//     try{
//         const user=new User(req.body)
//         await user.save() 
//         res.status(200).json({message:"User created"})
//     }catch(err){
//         res.status(500).json({message:"server error"})
//     }
// })
// router.get('/get',async(req,res)=>{
//     try{
//         const user=await User.find() 
//         res.status(200).json(user)
//     }catch(err){
//         res.status(500).json({message:"server error"})
//     }
// })
// router.get('/get/:id',async(req,res)=>{
//     try{
//         const user=await User.findById(req.params.id) 
//         res.status(200).json(user)
//     }catch(err){
//         res.status(500).json({message:"server error"})
//     }
// })
// router.put('/put/:id',async(req,res)=>{
//     try{
//         const user=await User.findByIdAndUpdate(req.params.id,req.body,{new:true}) 
//         res.status(200).json(user)
//     }catch(err){
//         res.status(500).json({message:"server error"})
//     }
// })
// router.delete('/delete/:id',async(req,res)=>{
//     try{
//         const user=await User.findByIdAndDelete(req.params.id) 
//         res.status(200).json(user)
//     }catch(err){
//         res.status(500).json({message:"server error"})
//     }
// })
// module.exports=router

// var express = require('express');
// var router = express.Router();
// const nodemailer = require('nodemailer');
// const User = require('../models/user');

// const transport = nodemailer.createTransport({
//     service:'gmail',
//     //port:465,//587
//     //secure:true,//no need
//     auth:{
//         user:"angelinnivya2004@gmail.com",
//         pass:"qvxp igun toud ujco"//app password
//     }
// });
// router.post('/signup',(req,res)=>{
//     try{
//         // console.log(req.body)
//     const{name,email,password}=req.body
//     const activationToken=Math.random().toString(36)+Date.now().toString(36)
//     const mailOptions={
//         from:"angelinnivya2004@gmail.com",
//         to:email,
//         subject:"Verify your mail from app name",
//         html:`
//             <h1>Welcome ${name}</h1>
//             <p>hello</p>
//             <a href="http://localhost:3000/users/activate/${activationToken}">Click here to activate</a>
//             `
//         };
    
//     transport.sendMail(mailOptions, async(err,succ)=>{
//     if(err){
//         console.error("Error while sending mail:", err); // 👈 this line helps you
//         res.status(400).json({message:"Can't send activation link"});
//     }
//     else{
//             const user=new User({name,email,password,activationToken});
//             await user.save()
//             res.status(200).json({message:"Activation mail sent and user connected successfully"});
//         }
//     });
//   }catch (err) {
//         res.status(500).json({ message: "Internal server error" });
//     }
// });

// router.get('/activate/:activationToken',async(req,res)=>{
//     try{
//         const{activationToken}=req.params;
//         const user = await User.findOneAndUpdate(
//             {activationToken} ,
//             {
//                 $set:{
//                 isActivated : true,
//                 activationToken:null
//                 }
//             }
//     );
//     if(!user){
//         res.status(400).json({message:"Cant do activation"});
//     }
//     res.status(200).json({message:"Activated successfully"});
// }
// catch(err){
//         res.status(500).json({message:"Internal Server error"})
//     }
// });
// module.exports=router;
