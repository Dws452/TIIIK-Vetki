const { MongoClient } = require('mongodb');
// карточки акторов держим отдельным модулем, чтобы не мешать их с кодом подключения
var data = require("./data.js").data;

// адрес, на котором обычно слушает mongod
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// имя базы берем осмысленное, под наш проект
const dbName = 'tik';

async function main() {
  // подключаемся к серверу баз данных
  await client.connect();
  console.log('Подключились к MongoDB');
  const db = client.db(dbName);
  const collection = db.collection('actors');

  // пока просто проверяем, что запись работает
  const insertResult = await collection.insertMany([{ a: 1 }, { a: 2 }, { a: 3 }]);
  console.log('Вставили документов:', insertResult.insertedCount);

  return 'готово';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());
