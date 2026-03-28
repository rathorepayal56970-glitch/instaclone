var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var expressSession = require('express-session');
const mongoose = require("mongoose");

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const passport = require('passport');

var app = express();


// ✅ ✅ MONGODB ATLAS CONNECTION (UPDATED)
mongoose.connect("mongodb+srv://payal:payal123@cluster0.br3t5ot.mongodb.net/instaclone")
  .then(() => console.log("✅ DB connected"))
  .catch(err => console.log("❌ DB error:", err));


// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


// ✅ SESSION
app.use(expressSession({
  resave: false,
  saveUninitialized: false,
  secret: "heyheyehhdd"
}));


// ✅ PASSPORT
app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser(usersRouter.serializeUser());
passport.deserializeUser(usersRouter.deserializeUser());


// ✅ MIDDLEWARES
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


// ✅ ROUTES
app.use('/', indexRouter);
app.use('/users', usersRouter);


// ❌ 404 handler
app.use(function(req, res, next) {
  next(createError(404));
});


// ❌ ERROR handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
