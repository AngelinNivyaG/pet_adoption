var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

module.exports = router;

// const express=require('express')
// const mongoose=require('mongoose')
// const users=require('./router/users')
// const bodyParser = require('body-parser')
// const app=express()
// mongoose.connect('mongodb://localhost:27017/NGP')
// .then(res=>console.log("Mongodb connected"))
// .catch(err=>console.log(err))
// app.get('/',(req,res)=>{
//     res.send("Hello")
// })

// app.use(bodyParser.json())
// app.use('/users',users)
// app.listen(5001,()=>{
//     console.log("Server is running on port 4000")
// })

