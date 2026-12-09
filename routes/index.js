var express = require('express');
var router = express.Router();

/* главная страница ядра */
router.get('/', function(req, res, next) {
  req.session.greeting = "Hi!!!";
  // счетчик берем из сессии, его считает посредник в app.js
  res.render('index', { title: 'Threat Intelligence Kernel', counter: req.session.counter });
});

module.exports = router;
