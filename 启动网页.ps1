# 45年植此青绿 - 启动脚本 (PowerShell)
# 如果 .bat 和 .vbs 都不行，用 PowerShell 运行这个
# 右键此文件 → "使用 PowerShell 运行"
# 或在 PowerShell 窗口中输入: .\启动网页.ps1

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

Write-Host ""
Write-Host "  ========================================"  -ForegroundColor Green
Write-Host "    45年植此青绿 —— 本地服务器启动器"      -ForegroundColor Green
Write-Host "  ========================================"  -ForegroundColor Green
Write-Host ""

# ---- 检测 Python ----
Write-Host "  [1/3] 检测 Python ..." -ForegroundColor Gray

$pythonCmd = $null
foreach ($cmd in @("py", "python", "python3")) {
    try {
        $ver = & $cmd --version 2>&1
        if ($LASTEXITCODE -eq 0) {
            $pythonCmd = $cmd
            Write-Host "  [OK] $ver" -ForegroundColor Green
            break
        }
    } catch {}
}

if (-not $pythonCmd) {
    Write-Host ""
    Write-Host "  [失败] 未检测到 Python" -ForegroundColor Red
    Write-Host ""
    Write-Host "  请安装 Python 后重试：" -ForegroundColor Yellow
    Write-Host "  1. Microsoft Store 搜索 Python 3.13"
    Write-Host "  2. https://www.python.org/downloads/"
    Write-Host "     (安装时勾选 Add python.exe to PATH)"
    Write-Host ""
    Read-Host "按 Enter 退出"
    exit 1
}

# ---- 找可用端口 ----
Write-Host "  [2/3] 查找可用端口 ..." -ForegroundColor Gray

$port = $null
foreach ($p in 8765..8775) {
    try {
        $code = & $pythonCmd -c "import socket; s=socket.socket(); s.bind(('',$p)); s.close()" 2>&1
        if ($LASTEXITCODE -eq 0) {
            $port = $p
            Write-Host "  [OK] 端口 $port" -ForegroundColor Green
            break
        }
    } catch {}
}

if (-not $port) {
    Write-Host "  [失败] 8765-8775 端口全部被占用" -ForegroundColor Red
    Read-Host "按 Enter 退出"
    exit 1
}

# ---- 启动 ----
Write-Host "  [3/3] 启动服务器 ..." -ForegroundColor Gray
Write-Host ""
Write-Host "  ========================================"  -ForegroundColor Cyan
Write-Host "   服务器地址: http://localhost:$port"        -ForegroundColor Cyan
Write-Host "   按 Ctrl+C 停止服务器"                      -ForegroundColor Cyan
Write-Host "  ========================================"  -ForegroundColor Cyan
Write-Host ""

# 打开浏览器
Start-Process "http://localhost:$port"

# 启动服务器
& $pythonCmd -m http.server $port --bind 0.0.0.0

Write-Host ""
Write-Host "  服务器已停止。" -ForegroundColor Gray
Read-Host "按 Enter 退出"
