var express = require('express');
var router = express.Router();

/* главная страница ядра */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Threat Intelligence Kernel' });
});

/* страница APT-29 */
router.get('/apt29', function(req, res, next) {
  res.render('actor', {
    title: 'APT-29',
    picture: '/images/apt29.png',
    desc: 'Группировка из России, ее связывают со службой внешней разведки. Работает тихо и долго: фишинг, подмена сайтов, свои бэкдоры. Целится в госструктуры и дипломатов.'
  });
});

/* страница Lazarus */
router.get('/lazarus', function(req, res, next) {
  res.render('actor', {
    title: 'Lazarus',
    picture: '/images/lazarus.png',
    desc: 'Группировка, за которой стоит КНДР. Мешает шпионаж с деньгами: биржи, банки, крипта. Любит поддельные вакансии для разработчиков.'
  });
});

/* страница FIN7 */
router.get('/fin7', function(req, res, next) {
  res.render('actor', {
    title: 'FIN7',
    picture: '/images/fin7.png',
    desc: 'Финансово мотивированная группа. Начинала с кассовых терминалов в США, потом ушла в фишинг и вымогательство. Известна подставными фирмами и набором своих инструментов.'
  });
});

module.exports = router;
