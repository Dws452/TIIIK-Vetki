var mongoose = require("mongoose")
mongoose.connect("mongodb://localhost/tik")
var User = require("./models/user.js").User

// вручную создаем одного аналитика, чтобы проверить модель
var first_user = new User({
  username: "analyst",
  password: "qwerty"
})

first_user.save().then(() => console.log("Пользователь создан"));
