@echo off
setlocal
title Hearts2Hearts Fan Archive

cd /d "%~dp0" || goto failed
call pnpm.cmd dev --open
if errorlevel 1 goto failed
exit /b 0

:failed
echo.
echo Unable to start the website. Check the error above.
pause
exit /b 1
