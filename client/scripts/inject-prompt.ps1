param (
    [string]$wsName = '',
    [string]$pName = ''
)

Add-Type @"
using System;
using System.Runtime.InteropServices;
using System.Threading;

public class WinAct {
    [DllImport("user32.dll")]
    public static extern bool SetForegroundWindow(IntPtr hWnd);
    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
    [DllImport("user32.dll")]
    public static extern bool IsIconic(IntPtr hWnd);
    [DllImport("user32.dll")]
    public static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")]
    public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);
    [DllImport("user32.dll")]
    public static extern bool AttachThreadInput(uint idAttach, uint idAttachTo, bool fAttach);
    [DllImport("user32.dll")]
    public static extern void keybd_event(byte bVk, byte bScan, uint dwFlags, UIntPtr dwExtraInfo);
    [DllImport("user32.dll")]
    public static extern bool GetWindowRect(IntPtr hWnd, out RECT lpRect);
    [DllImport("user32.dll")]
    public static extern bool SetCursorPos(int X, int Y);
    [DllImport("user32.dll")]
    public static extern void mouse_event(uint dwFlags, int dx, int dy, uint dwData, UIntPtr dwExtraInfo);

    [StructLayout(LayoutKind.Sequential)]
    public struct RECT {
        public int Left;
        public int Top;
        public int Right;
        public int Bottom;
    }

    private const uint MOUSEEVENTF_LEFTDOWN = 0x0002;
    private const uint MOUSEEVENTF_LEFTUP   = 0x0004;

    public static bool ForceForeground(IntPtr hWnd) {
        if (hWnd == IntPtr.Zero) return false;
        if (IsIconic(hWnd)) {
            ShowWindow(hWnd, 9); // SW_RESTORE
        } else {
            ShowWindow(hWnd, 5); // SW_SHOW
        }
        keybd_event(0, 0, 0, UIntPtr.Zero);
        uint currentThread = (uint)AppDomain.GetCurrentThreadId();
        uint forePid;
        IntPtr foreHwnd = GetForegroundWindow();
        uint foreThread = GetWindowThreadProcessId(foreHwnd, out forePid);
        if (foreThread != currentThread) {
            AttachThreadInput(currentThread, foreThread, true);
            SetForegroundWindow(hWnd);
            AttachThreadInput(currentThread, foreThread, false);
        } else {
            SetForegroundWindow(hWnd);
        }
        return true;
    }

    public static void SendKey(byte vk) {
        keybd_event(vk, 0, 0, UIntPtr.Zero);
        Thread.Sleep(35);
        keybd_event(vk, 0, 2, UIntPtr.Zero);
        Thread.Sleep(35);
    }

    public static void SendModifiedKey(byte modVk, byte vk) {
        keybd_event(modVk, 0, 0, UIntPtr.Zero);
        Thread.Sleep(45);
        keybd_event(vk, 0, 0, UIntPtr.Zero);
        Thread.Sleep(45);
        keybd_event(vk, 0, 2, UIntPtr.Zero);
        Thread.Sleep(45);
        keybd_event(modVk, 0, 2, UIntPtr.Zero);
        Thread.Sleep(60);
    }

    public static void SendCtrlKey(byte vk) {
        SendModifiedKey(0x11, vk); // VK_CONTROL = 0x11
    }

    public static void ClickChatBox(IntPtr hWnd) {
        RECT r;
        if (GetWindowRect(hWnd, out r)) {
            int width = r.Right - r.Left;
            int height = r.Bottom - r.Top;
            if (width > 300 && height > 200) {
                // In Antigravity IDE, the chat input sits at the bottom-right corner (~88% horizontal, ~93% vertical)
                int targetX = r.Left + (int)(width * 0.88);
                int targetY = r.Top + (int)(height * 0.93);
                SetCursorPos(targetX, targetY);
                Thread.Sleep(50);
                mouse_event(MOUSEEVENTF_LEFTDOWN, 0, 0, 0, UIntPtr.Zero);
                Thread.Sleep(40);
                mouse_event(MOUSEEVENTF_LEFTUP, 0, 0, 0, UIntPtr.Zero);
                Thread.Sleep(100);
            }
        }
    }
}
"@

$procs = Get-Process | Where-Object { $_.MainWindowHandle -ne [IntPtr]::Zero -and ($_.MainWindowTitle -or $_.ProcessName) }
$target = $null

# 1. Match subfolder/folder in title (e.g. landing, fileo, etc.)
if ($wsName -and $wsName -ne 'OverWatch') {
    $target = $procs | Where-Object { $_.MainWindowTitle -like "*$wsName*" } | Select-Object -First 1
}

# 2. Match parent folder in title (e.g. OverWatch)
if (-not $target -and $pName) {
    $target = $procs | Where-Object { $_.MainWindowTitle -like "*$pName*" } | Select-Object -First 1
}

# 3. Match Antigravity in title or process name
if (-not $target) {
    $target = $procs | Where-Object { $_.MainWindowTitle -like "*Antigravity*" -or $_.ProcessName -like "*antigravity*" } | Select-Object -First 1
}

# 4. Match Visual Studio Code / Cursor / Code
if (-not $target) {
    $target = $procs | Where-Object { $_.MainWindowTitle -like "*Visual Studio Code*" -or $_.ProcessName -match "^(Code|Cursor)$" } | Select-Object -First 1
}

# 5. Fallback: check terminal windows
if (-not $target) {
    $target = $procs | Where-Object { $_.ProcessName -match "^(WindowsTerminal|cmd|powershell)$" } | Select-Object -First 1
}

if ($target) {
    [WinAct]::ForceForeground($target.MainWindowHandle) | Out-Null
    Start-Sleep -Milliseconds 250

    $isTerm = $target.ProcessName -match "^(WindowsTerminal|cmd|powershell)$"
    $isAntigravity = ($target.MainWindowTitle -like "*Antigravity*" -or $target.ProcessName -like "*antigravity*")

    if (-not $isTerm) {
        # 1. Clear any stuck modifier keys, active menus, or open dropdowns
        [WinAct]::SendKey(0x1B) # VK_ESCAPE
        Start-Sleep -Milliseconds 80

        # 2. Focus Editor (Ctrl+1): guarantees focus exits the integrated terminal if active
        [WinAct]::SendCtrlKey(0x31) # '1' = 0x31 -> Ctrl+1
        Start-Sleep -Milliseconds 120

        # 3. Trigger Chat Focus:
        # Antigravity IDE registers 'antigravity.toggleChatFocus' on Ctrl+L (KeyCode 42 | KeyMod.CtrlCmd 2048 = 2090)
        # Cursor also uses Ctrl+L for chat focus
        [WinAct]::SendCtrlKey(0x4C) # 'L' = 0x4C -> Ctrl+L
        Start-Sleep -Milliseconds 250

        # 4. For Antigravity IDE, also perform a hardware click on the chat input area to guarantee focus
        if ($isAntigravity) {
            [WinAct]::ClickChatBox($target.MainWindowHandle)
            Start-Sleep -Milliseconds 150
        }
    }

    # 5. Paste the beamed prompt from clipboard (Ctrl+V)
    [WinAct]::SendCtrlKey(0x56) # 'V' = 0x56 -> Ctrl+V
    # 300ms delay to allow React / Lexical editor in Antigravity to commit the text tokens into DOM state
    Start-Sleep -Milliseconds 300

    # 6. Submit the prompt (Enter)
    [WinAct]::SendKey(0x0D) # VK_RETURN = 0x0D -> Enter

    Write-Output "OK:$($target.ProcessName):$($target.MainWindowTitle)"
} else {
    Write-Output "NOT_FOUND"
}
