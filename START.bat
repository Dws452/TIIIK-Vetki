@echo off
chcp 65001 >nul
title TIK - Threat Intelligence Kernel
cd /d "%~dp0"

echo ============================================
echo   TIK: запуск сайта
echo ============================================
echo.

echo [1/3] Проверяю MongoDB на 127.0.0.1:27017 ...
netstat -ano | findstr ":27017" | findstr LISTENING >nul
if errorlevel 1 (
  echo     MongoDB не запущена.
  echo     Запустите mongod и повторите. Файл mongod.exe лежит в папке bin.
  echo.
  pause
  exit /b 1
)
echo     ок, база слушает порт
echo.

echo [2/3] Ставлю зависимости ...
if not exist node_modules (
  call npm install
) else (
  echo     node_modules уже есть, пропускаю
)
echo.

echo [3/3] Засеваю базу и запускаю сервер ...
echo     Если база уже засеяна, будет ошибка duplicate key - это не страшно.
call node createDB.js
echo.
echo     Открываю http://localhost:3000
start "" http://localhost:3000
call npm start

pause
