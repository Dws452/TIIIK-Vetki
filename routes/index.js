var express = require('express');
var router = express.Router();

var User = require('../models/user').User;

/* главная страница ядра */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
  res.render('index', { title: 'Threat Intelligence Kernel', counter: req.session.counter });
});

/* страница входа и регистрации */
router.get('/logreg', function(req, res, next) {
  // первый заход на форму - ошибки еще нет
  res.render('logreg', { title: 'Вход', error: null });
});

/* сюда приходят данные формы */
router.post('/logreg', async function(req, res, next) {
  var username = req.body.username
  var password = req.body.password

  // ищем пользователя с таким именем
  var users = await User.find({ username: username });
  if (!users.length) {
    // нет такого - регистрируем нового
    var newUser = new User({ username: username, password: password });
    await newUser.save();
    req.session.user_id = newUser._id
    res.redirect('/')
  } else {
    var foundUser = users[0];
    if (foundUser.checkPassword(password)) {
      // пароль сошелся, запоминаем его в сессии
      req.session.user_id = foundUser._id
      res.redirect('/')
    } else {
      // второй заход на форму - уже с текстом ошибки
      res.render('logreg', { title: 'Вход', error: 'Пароль неверный' });
    }
  }
});

/* выход: стираем сессию и возвращаемся на главную */
router.post('/logout', function(req, res, next) {
  req.session.destroy();
  res.locals.user = null;
  res.redirect('/');
});

module.exports = router;
