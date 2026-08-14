@echo off
title Birthday Website Mobile Server
color 0A
echo =======================================================
echo    ROMANTIC BIRTHDAY WEBSITE - MOBILE PHONE SERVER 💖
echo =======================================================
echo.
echo Starting local web server...
echo.

for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
    set IP=%%a
    goto :found
)

:found
set IP=%IP: =%
echo -------------------------------------------------------
echo 📱 TO VIEW ON YOUR PHONE (Connected to same Wi-Fi):
echo.
echo 👉 Open Chrome/Safari on your phone and type:
echo    http://%IP%:8080
echo.
echo 🔒 FOR BOYFRIEND ADMIN PORTAL ON PHONE:
echo    http://%IP%:8080/admin.html
echo -------------------------------------------------------
echo.
echo Press Ctrl+C in this window when you want to stop the server.
echo.

python -m http.server 8080
pause
