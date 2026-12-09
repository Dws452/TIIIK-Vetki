var express = require('express');
var router = express.Router();

/* заготовка из express, тут будет список пользователей */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

module.exports = router;
