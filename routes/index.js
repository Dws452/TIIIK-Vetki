var express = require('express');
var router = express.Router();

/* главная страница ядра */
router.get('/', function(req, res, next) {
  // кладем в cookie приветствие и сразу рендерим страницу
  res.cookie('greeting', 'Hi!!!').render('index', { title: 'Threat Intelligence Kernel' });
});

module.exports = router;
