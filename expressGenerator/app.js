// var createError = require('http-errors');
// var express = require('express');
// var path = require('path');
// var cookieParser = require('cookie-parser');
// var logger = require('morgan');

// var indexRouter = require('./routes/index');
// var usersRouter = require('./routes/users');

// var app = express();

// // view engine setup
// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'jade');

// app.use(logger('dev'));
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

// app.use('/', indexRouter);
// app.use('/users', usersRouter);

// // catch 404 and forward to error handler
// app.use(function(req, res, next) {
//   next(createError(404));
// });

// // error handler
// app.use(function(err, req, res, next) {
//   // set locals, only providing error in development
//   res.locals.message = err.message;
//   res.locals.error = req.app.get('env') === 'development' ? err : {};

//   // render the error page
//   res.status(err.status || 500);
//   res.render('error');
// });

// module.exports = app;

// const express = require('express');
// const mongoose = require('mongoose');
// const users = require('./routes/users');
                                                                                                                                                                                                         

// const app = express();

// // MongoDB Connection
// mongoose.connect('mongodb://localhost:27017/pet_adoption', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// })
// .then(() => console.log("✅ MongoDB connected"))
// .catch(err => console.log("❌ MongoDB error: ", err));

// // Middleware
// app.use(bodyParser.json());

// // Routes
// app.get('/', (req, res) => {
//   res.send("Hello");
// });
// app.use('/users', users);

// // Start Server
// app.listen(5001, () => {
//   console.log("🚀 Server is running on port 5001");
// });

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();
const mongoose=require('mongoose');
const users=require('./routes/users')
const bodyParser = require('body-parser')
const cors=require('cors')
// view engine setup
mongoose.connect('mongodb://127.0.0.1:27017/pet_adoption')
.then(res=>console.log("Mongodb connected"))
.catch(err=>console.log(err))
app.get('/',(req,res)=>{
    res.send("Hello")
})

app.use(bodyParser.json())
app.use('/users',users)
app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use(cors())

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;