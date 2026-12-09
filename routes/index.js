var express = require('express');
var router = express.Router();

/* главная страница ядра */
router.get('/', function(req, res, next) {
  // проверяем, что сессия пишется и читается
  req.session.greeting = "Hi!!!";
  res.render('index', { title: 'Threat Intelligence Kernel' });
});

module.exports = router;
