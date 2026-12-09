var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
// база, из которой приложение берет карточки акторов
mongoose.connect('mongodb://localhost/tik');
var session = require("express-session");
var MongoStore = require("connect-mongo");

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var actorsRouter = require('./routes/actors');

var app = express();

// где лежат шаблоны и чем их рендерить
// ejs-locals дает тег layout, чтобы не копировать шапку сайта на каждой странице
app.engine('ejs', require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// папка public открыта наружу, остальное закрыто
app.use(express.static(path.join(__dirname, 'public')));

// сессия живет минуту, храним ее в отдельной коллекции sessions
app.use(session({
  secret: "TIK",
  cookie: { maxAge: 60 * 1000 },
  proxy: true,
  resave: true,
  saveUninitialized: true,
  store: MongoStore.create({ mongoUrl: 'mongodb://localhost/tik' })
}))

// считаем каждый заход на любую страницу сайта
app.use(function(req, res, next) {
  req.session.counter = req.session.counter + 1 || 1
  next()
})
app.use(require("./middlewares/createMenu.js"))
app.use(require("./middlewares/createUser.js"))

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/actors', actorsRouter);

// если адрес не найден - отдаем 404
app.use(function(req, res, next) {
  next(createError(404));
});

// сюда прилетают все ошибки приложения
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.render('error', { title: 'TIK' });
});

module.exports = app;
