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

module.exports = router;
