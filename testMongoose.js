const mongoose = require('mongoose');

// отдельная тестовая база, чтобы не трогать основную
mongoose.connect('mongodb://127.0.0.1:27017/tikTest');

// самая простая модель, просто для проверки связи
const Actor = mongoose.model('Actor', { name: String });

const actor = new Actor({ name: 'APT-29' });
actor.save().then(() => console.log('Запись сохранена'));
