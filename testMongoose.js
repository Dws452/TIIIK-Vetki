const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/tikTest');

// схема описывает поля документа, а не просто тип
var schema = mongoose.Schema({ name: String })

// у схемы могут быть свои методы, как у обычного объекта
schema.methods.report = function() {
  console.log(this.name + " есть в базе знаний");
}

const Actor = mongoose.model('Actor', schema);

const actor = new Actor({ name: 'APT-29' });
actor.save().then(() => actor.report());
