var express = require('express');
var router = express.Router();

/* заготовка роутера для всех адресов, которые начинаются с /actors */
router.get('/', function(req, res, next) {
  res.send('Раздел actors: тут будут карточки субъектов угроз');
});

/* один актор по нику из адреса */
router.get("/:nick", function(req, res, next) {
  res.send(req.params.nick);
});

module.exports = router;
