' 45年植此青绿 - 启动脚本
' 如果 .bat 打不开，双击这个 .vbs 文件

Dim WshShell, FSO, ScriptDir
Set WshShell = CreateObject("WScript.Shell")
Set FSO = CreateObject("Scripting.FileSystemObject")
ScriptDir = FSO.GetParentFolderName(WScript.ScriptFullName)

' ---- 检测 Python ----
Dim pythonCmd
pythonCmd = ""

If TestPython("py") Then
    pythonCmd = "py"
ElseIf TestPython("python") Then
    pythonCmd = "python"
ElseIf TestPython("python3") Then
    pythonCmd = "python3"
End If

If pythonCmd = "" Then
    MsgBox "未检测到 Python，请先安装：" & vbCrLf & vbCrLf & _
           "方法一：Microsoft Store 搜索 Python 3.13" & vbCrLf & _
           "方法二：https://www.python.org/downloads/" & vbCrLf & _
           "      安装时务必勾选 Add python.exe to PATH" & vbCrLf & vbCrLf & _
           "安装完成后重新运行本脚本。", _
           vbCritical, "启动失败 - 缺少 Python"
    WScript.Quit 1
End If

' ---- 找可用端口 ----
Dim port, p
port = 0
For p = 8765 To 8775
    If PortFree(p, pythonCmd) Then
        port = p
        Exit For
    End If
Next

If port = 0 Then
    MsgBox "端口 8765-8775 全部被占用。" & vbCrLf & _
           "请关闭占用端口的程序后重试。", _
           vbCritical, "启动失败 - 端口占用"
    WScript.Quit 1
End If

' ---- 启动服务器 ----
' 用 cmd 窗口运行，用户关闭窗口即停止服务器
Dim serverCmd
serverCmd = "cmd /k ""cd /d """ & ScriptDir & """ && echo 45年植此青绿 - 服务器运行中 && echo 地址: http://localhost:" & port & " && echo 关闭本窗口即停止服务器 && echo. && " & pythonCmd & " -m http.server " & port & " --bind 0.0.0.0"""

WshShell.Run serverCmd, 1, False

' 等服务器就绪
WScript.Sleep 2000

' 打开浏览器
WshShell.Run "http://localhost:" & port

MsgBox "服务器已启动！" & vbCrLf & vbCrLf & _
       "浏览器已打开 http://localhost:" & port & vbCrLf & vbCrLf & _
       "查看完毕后，关闭命令行窗口即可。", _
       vbInformation, "45年植此青绿"

WScript.Quit 0

' ========== 辅助函数 ==========

Function TestPython(cmd)
    On Error Resume Next
    Dim exec, output
    Set exec = WshShell.Exec(cmd & " --version")
    output = exec.StdOut.ReadAll()
    If Err.Number <> 0 Then
        TestPython = False
    ElseIf InStr(output, "Python") > 0 Then
        TestPython = True
    Else
        TestPython = False
    End If
    On Error GoTo 0
End Function

Function PortFree(p, pyCmd)
    On Error Resume Next
    Dim exec
    Set exec = WshShell.Exec(pyCmd & " -c ""import socket; s=socket.socket(); s.bind((''," & p & ")); s.close()""")
    Do While exec.Status = 0
        WScript.Sleep 50
    Loop
    PortFree = (exec.ExitCode = 0)
    If Err.Number <> 0 Then PortFree = False
    On Error GoTo 0
End Function
