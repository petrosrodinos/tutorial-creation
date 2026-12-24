@echo off
rem Double-click to open the tutorials in your browser.
cd /d "%~dp0"
node tools/serve.mjs --open
pause
