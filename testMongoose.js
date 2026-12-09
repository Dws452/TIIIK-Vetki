const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/tikTest');

// проверяем уже настоящую модель проекта
var Actor = require('./models/actor.js').Actor

var actor = new Actor({
  title: "APT-29",
  nick: "apt29"
})

actor.save();
