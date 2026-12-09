# Threat Intelligence Kernel (TIK)

Учебный проект по пособию «Программирование: учебный проект на JavaScript».
Тема переделана: вместо мультфильма «Три кота» — ядро хранения знаний о
субъектах угроз (threat intelligence).

Стек тот же: Node.js, Express, MongoDB, EJS, Bootstrap.

## Как запустить

```
npm install
mongod                # в отдельном терминале
node createDB.js      # засеять базу tik коллекцией actors
npm start             # http://localhost:3000
```

## Ветки

Каждый пункт пособия — отдельная ветка `vetki_<глава>_<пункт>`, они идут
цепочкой: `main` → `vetki_4_2` → `vetki_4_3` → ... → `vetki_10_8`.
Полное приложение собирается на последней ветке.

Список и назначение веток — в файле `VETKI.md`.
