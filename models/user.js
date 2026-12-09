var mongoose = require("mongoose")
var crypto = require("crypto")
var Schema = mongoose.Schema

// пароль в базе не храним: только соль и хеш от пароля
var userSchema = new Schema({
  username: {
    type: String,
    unique: true,
    required: true
  },
  hashedPassword: {
    type: String,
    required: true
  },
  salt: {
    type: String,
    required: true
  },
  created: {
    type: Date,
    default: Date.now
  }
})

// виртуальное поле: в базе его нет, оно сразу считает соль и хеш
userSchema.virtual("password").set(function(password) {
  this._purePassword = password
  this.salt = Math.random() + ""
  this.hashedPassword = this.encryptPassword(password)
}).get(function() {
  return this._purePassword
})

// один и тот же пароль с разной солью дает разный хеш
userSchema.methods.encryptPassword = function(password) {
  return crypto.createHmac('sha1', this.salt).update(password).digest('hex')
}

// проверка при входе: считаем хеш заново и сравниваем с тем, что в базе
userSchema.methods.checkPassword = function(password) {
  return this.encryptPassword(password) === this.hashedPassword
}

module.exports.User = mongoose.model("User", userSchema)
