const { MongoClient } = require('mongodb');
// карточки акторов держим отдельным модулем, чтобы не мешать их с кодом подключения
var data = require("./data.js").data;

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'tik';

async function main() {
  await client.connect();
  console.log('Подключились к MongoDB');
  const db = client.db(dbName);
  // модель Actor в mongoose создаст такую же коллекцию actors
  const collection = db.collection('actors');

  // заливаем сразу весь массив карточек
  const insertResult = await collection.insertMany(data);
  console.log('Вставили документов:', insertResult.insertedCount);

  return 'готово';
}

main()
  .then(console.log)
  .catch(console.error)
  .finally(() => client.close());
