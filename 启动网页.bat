@echo off
chcp 65001 >nul
title 45年植此青绿 — 数据新闻

echo.
echo   ╔══════════════════════════════════╗
echo   ║   45年植此青绿 — 数据新闻作品    ║
echo   ║   第十一届中国数据新闻大赛       ║
echo   ╚══════════════════════════════════╝
echo.
echo   正在启动本地服务器...

:: 尝试端口 8765，被占用则尝试其他端口
set PORT=8765

:find_port
python -c "import socket; s=socket.socket(); s.bind(('',%PORT%)); s.close()" 2>nul
if %errorlevel% neq 0 (
    set /a PORT+=1
    goto find_port
)

:: 检测 Python
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo   Python 服务器已启动: http://localhost:%PORT%
    echo   按 Ctrl+C 停止服务器
    echo.
    start http://localhost:%PORT%
    python -m http.server %PORT%
    goto end
)

:: 备选：尝试 Python3
python3 --version >nul 2>&1
if %errorlevel% equ 0 (
    echo   Python3 服务器已启动: http://localhost:%PORT%
    echo   按 Ctrl+C 停止服务器
    echo.
    start http://localhost:%PORT%
    python3 -m http.server %PORT%
    goto end
)

:: 无 Python 时的提示
echo.
echo   [错误] 未检测到 Python，请手动安装 Python 后重试：
echo   https://www.python.org/downloads/
echo.
echo   或使用任意 HTTP 服务器打开此文件夹。
echo.
pause
goto end

:end
