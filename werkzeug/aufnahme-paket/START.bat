@echo off
chcp 65001 >nul
title Lese-Meister Vorlesestimme
cd /d "%~dp0"
if not exist aufnahmen.py goto auspacken
if not exist texte.json goto auspacken
where py >nul 2>&1
if not errorlevel 1 goto mitpy
python --version >nul 2>&1
if not errorlevel 1 goto mitpython
echo.
echo Python fehlt noch. Bitte im Microsoft Store nach "Python Install Manager" suchen,
echo installieren und danach START.bat noch einmal doppelklicken.
goto ende
:mitpy
py aufnahmen.py
goto ende
:mitpython
python aufnahmen.py
goto ende
:auspacken
echo.
echo Bitte die ZIP-Datei zuerst entpacken: Rechtsklick, "Alle extrahieren".
:ende
echo.
pause
