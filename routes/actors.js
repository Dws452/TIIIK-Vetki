var express = require('express');
var router = express.Router();
var Actor = require('../models/actor').Actor;

/* заготовка роутера для всех адресов, которые начинаются с /actors */
router.get('/', function(req, res, next) {
  res.send('Раздел actors: тут будут карточки субъектов угроз');
});

/* один актор по нику из адреса */
router.get("/:nick", async function(req, res, next) {
  // ищем в базе того, чей ник совпал с адресом
  var actors = await Actor.find({ nick: req.params.nick });
  if (!actors.length) return next(new Error("Такого субъекта нет в базе TIK"))
  var actor = actors[0];
  res.render('actor', {
    title: actor.title,
    picture: actor.avatar,
    desc: actor.desc
  });
});

module.exports = router;
