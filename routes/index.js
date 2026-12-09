var express = require('express');
var router = express.Router();

/* главная страница ядра */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Threat Intelligence Kernel' });
});

module.exports = router;
