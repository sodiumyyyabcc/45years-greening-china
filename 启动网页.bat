@echo off
setlocal enabledelayedexpansion
title 45年植此青绿

echo.
echo   ========================================
echo     45年植此青绿 —— 启动本地服务器
echo     第十一届中国数据新闻大赛参赛作品
echo   ========================================
echo.

:: ============================================
:: 第一步：检测 Python
:: ============================================
echo   [1/3] 检测 Python ...

set PYTHON_CMD=

:: 方式1: py launcher (Windows 官方推荐)
py --version >nul 2>&1
if !errorlevel! equ 0 (
    set PYTHON_CMD=py
    echo   [OK] 找到 Python (py launcher)
    goto :found
)

:: 方式2: python
python --version >nul 2>&1
if !errorlevel! equ 0 (
    set PYTHON_CMD=python
    echo   [OK] 找到 Python (python)
    goto :found
)

:: 方式3: python3
python3 --version >nul 2>&1
if !errorlevel! equ 0 (
    set PYTHON_CMD=python3
    echo   [OK] 找到 Python (python3)
    goto :found
)

:: 都没找到 —— 显示错误
echo.
echo   [失败] 未检测到 Python
echo.
echo   ========================================
echo   请安装 Python 后重试：
echo.
echo   方法一：打开 Microsoft Store
echo     搜索 "Python 3.13" 并安装
echo.
echo   方法二：官网下载
echo     https://www.python.org/downloads/
echo     注意！安装时勾选 "Add python.exe to PATH"
echo.
echo   安装完成后，回到这里双击"启动网页.bat"
echo   ========================================
echo.
pause
exit /b 1

:found

:: 确认一下版本
for /f "tokens=*" %%v in ('%PYTHON_CMD% --version 2^>^&1') do echo   [OK] %%v

:: ============================================
:: 第二步：找可用端口
:: ============================================
echo   [2/3] 查找可用端口 ...

for /l %%p in (8765,1,8775) do (
    %PYTHON_CMD% -c "import socket; s=socket.socket(); s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1); s.bind(('',%%p)); s.close()" 2>nul
    if !errorlevel! equ 0 (
        set PORT=%%p
        echo   [OK] 使用端口 !PORT!
        goto :start
    )
)

echo   [失败] 8765-8775 端口均被占用
pause
exit /b 1

:: ============================================
:: 第三步：启动
:: ============================================
:start
echo   [3/3] 启动服务器 ...

echo.
echo   ========================================
echo     服务器地址：
echo.
echo     本机访问:   http://localhost:!PORT!
echo.
echo     按 Ctrl+C 停止服务器
echo   ========================================
echo.

:: 先打开浏览器（浏览器启动需要1-2秒，此时服务器刚好就绪）
start "" http://localhost:!PORT!

:: 启动服务器
%PYTHON_CMD% -m http.server !PORT! --bind 0.0.0.0

:: 服务器停止后
echo.
echo   服务器已停止。按任意键关闭窗口。
pause >nul
