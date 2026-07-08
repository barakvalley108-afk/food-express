@echo off
setlocal

where node >nul 2>nul
if %errorlevel%==0 (
  node server.js
  goto :end
)

set BUNDLED_NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe
if exist "%BUNDLED_NODE%" (
  "%BUNDLED_NODE%" server.js
  goto :end
)

echo Node.js is not installed or not available in PATH.
echo Install Node.js LTS, then run: npm start
pause

:end
endlocal
