import { execFile, spawn } from 'child_process';
import path from 'path';
import fs from 'fs';

export interface PromptInjectionResult {
  success: boolean;
  targetTitle?: string;
  targetProcess?: string;
  error?: string;
}

/**
 * Injects a beamed prompt into the active Antigravity / IDE / terminal window.
 * Uses Win32 AttachThreadInput and SetForegroundWindow to bypass Windows foreground locks,
 * activates the window, focuses the chat input (Ctrl+L), pastes the clipboard (Ctrl+V),
 * and submits (Enter).
 */
export async function injectPromptToWindow(
  workspace?: string,
  _promptText?: string,
  autoEnter: boolean = true
): Promise<PromptInjectionResult> {
  const ws = workspace || '';
  const wsName = ws ? path.basename(ws).replace(/["`$\\]/g, '') : '';
  const parentName = ws ? path.basename(path.dirname(ws)).replace(/["`$\\]/g, '') : '';

  // Locate inject-prompt.ps1 in scripts directory across dev and production paths
  const candidates = [
    path.resolve(__dirname, '../../scripts/inject-prompt.ps1'),
    path.resolve(__dirname, '../scripts/inject-prompt.ps1'),
    path.resolve(process.cwd(), 'client/scripts/inject-prompt.ps1'),
    path.resolve(process.cwd(), 'scripts/inject-prompt.ps1'),
    'c:\\Users\\adilr\\Documents\\open-source\\OverWatch\\client\\scripts\\inject-prompt.ps1',
  ];

  const scriptPath = candidates.find((p) => fs.existsSync(p));

  return new Promise((resolve) => {
    if (scriptPath) {
      // Execute via -File parameter directly (completely avoids command line length limits)
      const args = [
        '-NoProfile',
        '-NonInteractive',
        '-ExecutionPolicy',
        'Bypass',
        '-File',
        scriptPath,
        '-wsName',
        wsName,
        '-pName',
        parentName,
        '-autoEnter',
        autoEnter ? '$true' : '$false',
      ];

      execFile('powershell.exe', args, { timeout: 8000, windowsHide: true }, (err, stdout) => {
        if (err) {
          return resolve({ success: false, error: err.message });
        }
        const trimmed = (stdout || '').trim();
        if (trimmed.startsWith('OK:')) {
          const parts = trimmed.split(':');
          const targetProcess = parts[1] || '';
          const targetTitle = parts.slice(2).join(':') || '';
          return resolve({ success: true, targetProcess, targetTitle });
        }
        return resolve({ success: false, error: trimmed || 'Target window not found' });
      });
    } else {
      // Fallback: stream script via STDIN directly to PowerShell process
      const child = spawn(
        'powershell.exe',
        ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', '-'],
        { stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true }
      );

      let stdout = '';
      let stderr = '';

      child.stdout.on('data', (d) => (stdout += d.toString()));
      child.stderr.on('data', (d) => (stderr += d.toString()));

      child.on('close', (code) => {
        const trimmed = (stdout || '').trim();
        if (trimmed.startsWith('OK:')) {
          const parts = trimmed.split(':');
          const targetProcess = parts[1] || '';
          const targetTitle = parts.slice(2).join(':') || '';
          return resolve({ success: true, targetProcess, targetTitle });
        }
        if (code !== 0) {
          return resolve({ success: false, error: stderr || `Process exited with code ${code}` });
        }
        return resolve({ success: false, error: trimmed || 'Target window not found' });
      });

      const fallbackScript = `
        $wshell = New-Object -ComObject wscript.shell
        $target = Get-Process | Where-Object { $_.MainWindowTitle -like "*${wsName}*" -or $_.MainWindowTitle -like "*Antigravity*" -or $_.ProcessName -match "^(Code|Cursor|antigravity)$" } | Select-Object -First 1
        if ($target) {
            $wshell.AppActivate($target.Id)
            Start-Sleep -Milliseconds 250
            $wshell.SendKeys('^l')
            Start-Sleep -Milliseconds 150
            $wshell.SendKeys('^v')
            Start-Sleep -Milliseconds 100
            $wshell.SendKeys('{ENTER}')
            Write-Output "OK:$($target.ProcessName):$($target.MainWindowTitle)"
        } else {
            Write-Output "NOT_FOUND"
        }
      `;
      child.stdin.write(fallbackScript);
      child.stdin.end();
    }
  });
}
