var express = require('express');
var router = express.Router();

/* главная страница ядра */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
  res.render('index', { title: 'Threat Intelligence Kernel', counter: req.session.counter });
});

/* страница входа и регистрации */
router.get('/logreg', function(req, res, next) {
  res.render('logreg', { title: 'Вход' });
});

/* сюда приходят данные формы */
router.post('/logreg', function(req, res, next) {
  var username = req.body.username
  var password = req.body.password
  // пока просто смотрим, что поля доехали
  console.log(username);
  console.log(password);
});

module.exports = router;
