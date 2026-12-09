var Actor = require("../models/actor").Actor

// готовим массив пунктов меню один раз на запрос, шаблоны берут его как nav
module.exports = async function(req, res, next) {
  res.locals.nav = []

  // из базы нужны только имя и ник, остальное не тащим
  var menu = await Actor.find(null, { _id: 0, title: 1, nick: 1 });
  if (menu.length != 0) {
    res.locals.nav = menu;
  }
  next();
}
