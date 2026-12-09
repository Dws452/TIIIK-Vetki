var mongoose = require('mongoose')
var Schema = mongoose.Schema

// карточка субъекта угрозы: имя, короткий ник для адреса, значок и описание
var actorSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,
    required: true
  },
  avatar: String,
  desc: String,
  created: {
    type: Date,
    default: Date.now
  }
})

module.exports.Actor = mongoose.model("Actor", actorSchema)
