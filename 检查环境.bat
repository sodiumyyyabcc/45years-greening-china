@echo off
setlocal enabledelayedexpansion
title 环境诊断 - 45年植此青绿
echo.
echo   ========================================
echo     环境诊断工具
echo     检查您的电脑是否能运行此网页
echo   ========================================
echo.

:: ---- Python 检测 ----
echo   [检测] Python 安装状态
echo   --------------------

py --version >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%v in ('py --version 2^>^&1') do echo   [OK] py launcher: %%v
) else (
    echo   [未找到] py launcher
)

python --version >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%v in ('python --version 2^>^&1') do echo   [OK] python: %%v
) else (
    echo   [未找到] python
)

python3 --version >nul 2>&1
if %errorlevel% equ 0 (
    for /f "tokens=*" %%v in ('python3 --version 2^>^&1') do echo   [OK] python3: %%v
) else (
    echo   [未找到] python3
)

echo.
echo   [检测] 端口占用情况
echo   --------------------
for /l %%p in (8765,1,8770) do (
    python -c "import socket; s=socket.socket(); s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1); s.bind(('',%%p)); s.close()" 2>nul
    if !errorlevel! equ 0 (
        echo   [空闲] 端口 %%p
    ) else (
        echo   [占用] 端口 %%p
    )
)

echo.
echo   [检测] 项目文件完整性
echo   --------------------
if exist "index.html" (echo   [OK] index.html) else (echo   [缺失] index.html)
if exist "assets\js\echarts.min.js" (echo   [OK] echarts.min.js) else (echo   [缺失] echarts.min.js)
if exist "assets\js\data.js" (echo   [OK] data.js) else (echo   [缺失] data.js)
if exist "assets\js\charts.js" (echo   [OK] charts.js) else (echo   [缺失] charts.js)
if exist "assets\js\main.js" (echo   [OK] main.js) else (echo   [缺失] main.js)
if exist "assets\js\china-geo.js" (echo   [OK] china-geo.js) else (echo   [缺失] china-geo.js)
if exist "assets\js\particles.js" (echo   [OK] particles.js) else (echo   [缺失] particles.js)
if exist "assets\css\main.css" (echo   [OK] main.css) else (echo   [缺失] main.css)

echo.
echo   ========================================
echo   诊断完成！请截图此窗口发给我。
echo   ========================================
echo.
pause
