var express = require('express');
var router = express.Router();
const nodemailer = require('nodemailer');
const User = require('../models/user');

const transport = nodemailer.createTransport({
    service:'gmail',
    //port:465,//587
    //secure:true,//no need
    auth:{
         user:"angelinnivya2004@gmail.com",
        pass:"agxdkfiewfgofdud"
    }
});
router.post('/signup',(req,res)=>{
    try{
        // console.log(req.body)
    const{name,email,password}=req.body
    const activationToken=Math.random().toString(36)+Date.now().toString(36)
    const mailOptions={
        from:"angelinnivya2004@gmail.com",
        to:email,
        subject:"Verify your mail from app name",
        html:`
            <h1>Welcome ${name}</h1>
            <p>hello</p>
            <a href="http://localhost:3000/users/activate/${activationToken}">Click here to activate</a>
            `
        };
    
    transport.sendMail(mailOptions, async(err,succ)=>{
    if(err){
        console.error("Error while sending mail:", err); // 👈 this line helps you
        res.status(400).json({message:"Can't send activation link"});
    }
    else{
            const user=new User({name,email,password,activationToken});
            await user.save()
            res.status(200).json({message:"Activation mail sent and user connected successfully"});
        }
    });
  }catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get('/activate/:activationToken',async(req,res)=>{
    try{
        const{activationToken}=req.params;
        const user = await User.findOneAndUpdate(
            {activationToken} ,
            {
                $set:{
                isActivated : true,
                activationToken:null
                }
            }
    );
    if(!user){
        res.status(400).json({message:"Cant do activation"});
    }
    res.status(200).json({message:"Activated successfully"});
}
catch(err){
        res.status(500).json({message:"Internal Server error"})
    }
});
module.exports=router;
