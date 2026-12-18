@echo off
cd /d "%~dp0"
echo Visit http://127.0.0.1:4321/ in Chrome. Keep this window open while studying.
echo Press Ctrl+C to stop. If Python is unavailable, open index.html directly.
where py >nul 2>nul
if errorlevel 1 (python -m http.server 4321 --bind 127.0.0.1) else (py -3 -m http.server 4321 --bind 127.0.0.1)
pause
