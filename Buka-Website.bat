@echo off
title SIPOLOGY // NODE-01 Server Lokal
cd /d "%~dp0"
echo ==========================================================
echo   SIPOLOGY // NODE-01 — Server Lokal
echo ==========================================================
echo.
if not exist "dist\index.html" (
  echo Membangun berkas produksi pertama kali...
  call npm run build
)
echo Menjalankan server di http://localhost:5173/ ...
echo Browser akan terbuka otomatis. Biarkan jendela ini tetap terbuka.
echo.
call npm run preview -- --port 5173 --open
pause
