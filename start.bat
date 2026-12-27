@echo off
chcp 65001 >nul
title TOTALNY CHAOS - uruchamianie
cd /d "%~dp0"

echo.
echo =====================================
echo       TOTALNY CHAOS - START
echo =====================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Nie znaleziono Node.js.
  echo Zainstaluj Node.js LTS ze strony https://nodejs.org/
  echo Po instalacji uruchom ponownie ten plik start.bat.
  pause
  exit /b 1
)

echo [1/2] Instalowanie wymaganych pakietow...
call npm install
if errorlevel 1 (
  echo.
  echo Instalacja nie powiodla sie. Sprawdz polaczenie z internetem.
  pause
  exit /b 1
)

echo.
echo [2/2] Uruchamianie serwera...
echo Gra bedzie dostepna pod adresem http://localhost:3000
echo Aby zakonczyc, zamknij to okno.
echo.
call npm start
pause
