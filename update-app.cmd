@echo off
rem Pulls the latest dio-ver from GitHub and reinstalls Exiled Exchange 2 f. Dio
cd /d "%~dp0"
node main\build\local-install.mjs --update
echo.
pause
