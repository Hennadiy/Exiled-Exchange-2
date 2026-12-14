@echo off
rem Merges the latest Kvan7/Exiled-Exchange-2 release (master) into dio-ver, then rebuilds, reinstalls and pushes
rem Exiled Exchange 2 f. Dio. On merge conflicts it changes nothing and lists the files.
cd /d "%~dp0"
node main\build\local-install.mjs --upstream
echo.
pause
