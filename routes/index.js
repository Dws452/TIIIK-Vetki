var express = require('express');
var router = express.Router();

/* главная страница ядра */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Threat Intelligence Kernel' });
});

/* страница APT-29 */
router.get('/apt29', function(req, res, next) {
  res.send("<h1>Страница APT-29</h1>")
});

/* страница Lazarus */
router.get('/lazarus', function(req, res, next) {
  res.send("<h1>Страница Lazarus</h1>")
});

/* страница FIN7 */
router.get('/fin7', function(req, res, next) {
  res.send("<h1>Страница FIN7</h1>")
});

module.exports = router;
