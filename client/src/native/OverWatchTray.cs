using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace OverWatchTray
{
    internal static class Program
    {
        private static Mutex _mutex;

        [STAThread]
        private static void Main()
        {
            bool createdNew;
            _mutex = new Mutex(true, @"Global\OverWatchTraySingleton", out createdNew);
            if (!createdNew)
            {
                // Another instance is already running
                return;
            }

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new TrayApplicationContext());

            GC.KeepAlive(_mutex);
        }
    }

    internal class TrayApplicationContext : ApplicationContext
    {
        private readonly string _clientRoot;
        private readonly string _icoPath;
        private readonly string _logPath;
        private readonly string _nodeScript;
        private readonly string _disabledFlagPath;
        private readonly NotifyIcon _notifyIcon;
        private readonly object _logLock = new object();

        private ToolStripMenuItem _headerItem;
        private ToolStripMenuItem _modeToggleItem;
        private Process _daemonProc;
        private StreamWriter _logWriter;
        private bool _isExiting = false;

        public TrayApplicationContext()
        {
            // OverWatch.exe lives in client/
            _clientRoot = AppDomain.CurrentDomain.BaseDirectory.TrimEnd('\\');
            _icoPath = Path.Combine(_clientRoot, "assets", "overwatch.ico");
            _logPath = Path.Combine(_clientRoot, "daemon.log");
            _nodeScript = Path.Combine(_clientRoot, "dist", "index.js");
            _disabledFlagPath = Path.Combine(_clientRoot, ".disabled");

            ClearDaemonLog();
            StopStaleNodeProcesses();

            _notifyIcon = new NotifyIcon
            {
                Text = "OverWatch • Mobile Interlock (Live)",
                Visible = true
            };

            try
            {
                if (File.Exists(_icoPath))
                {
                    _notifyIcon.Icon = new Icon(_icoPath);
                }
                else
                {
                    _notifyIcon.Icon = SystemIcons.Shield;
                }
            }
            catch
            {
                _notifyIcon.Icon = SystemIcons.Shield;
            }

            var menu = new ContextMenuStrip();
            _headerItem = new ToolStripMenuItem("")
            {
                Enabled = false
            };
            _modeToggleItem = new ToolStripMenuItem("", null, OnToggleModeClicked);
            var restartItem = new ToolStripMenuItem("Restart Daemon", null, OnRestartClicked);
            var logsItem = new ToolStripMenuItem("View Daemon Logs", null, OnViewLogsClicked);
            var exitItem = new ToolStripMenuItem("Exit", null, OnExitClicked);

            menu.Items.Add(_headerItem);
            menu.Items.Add(new ToolStripSeparator());
            menu.Items.Add(_modeToggleItem);
            menu.Items.Add(restartItem);
            menu.Items.Add(logsItem);
            menu.Items.Add(new ToolStripSeparator());
            menu.Items.Add(exitItem);

            _notifyIcon.ContextMenuStrip = menu;
            _notifyIcon.DoubleClick += OnViewLogsClicked;

            UpdateModeUI();
            StartDaemonProcess();
        }

        private void ClearDaemonLog()
        {
            lock (_logLock)
            {
                try
                {
                    if (_logWriter != null)
                    {
                        _logWriter.Dispose();
                        _logWriter = null;
                    }
                    File.WriteAllText(_logPath, "", Encoding.UTF8);
                }
                catch { }
            }
        }

        private void WriteLogLine(string line)
        {
            if (line == null) return;
            lock (_logLock)
            {
                try
                {
                    if (_logWriter == null)
                    {
                        var fs = new FileStream(_logPath, FileMode.Append, FileAccess.Write, FileShare.ReadWrite);
                        _logWriter = new StreamWriter(fs, Encoding.UTF8) { AutoFlush = true };
                    }
                    _logWriter.WriteLine(line);
                }
                catch { }
            }
        }

        private string FindNodeExe()
        {
            string pathEnv = Environment.GetEnvironmentVariable("PATH") ?? "";
            foreach (string dir in pathEnv.Split(';'))
            {
                if (string.IsNullOrWhiteSpace(dir)) continue;
                try
                {
                    string candidate = Path.Combine(dir.Trim(), "node.exe");
                    if (File.Exists(candidate)) return candidate;
                }
                catch { }
            }

            string programFiles = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), "nodejs", "node.exe");
            if (File.Exists(programFiles)) return programFiles;

            return "node.exe";
        }

        private void StopStaleNodeProcesses()
        {
            try
            {
                var psi = new ProcessStartInfo
                {
                    FileName = "powershell.exe",
                    Arguments = "-NoProfile -NonInteractive -WindowStyle Hidden -Command \"Get-CimInstance Win32_Process -Filter \\\"Name = 'node.exe'\\\" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -match 'dist[\\\\/]index\\.js' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }\"",
                    CreateNoWindow = true,
                    UseShellExecute = false,
                    WindowStyle = ProcessWindowStyle.Hidden
                };
                using (var p = Process.Start(psi))
                {
                    if (p != null) p.WaitForExit(3000);
                }
            }
            catch { }
        }

        private void StartDaemonProcess()
        {
            StopDaemonProcess();

            if (!File.Exists(_nodeScript))
            {
                WriteLogLine("[OverWatch.exe] Error: dist\\index.js not found. Please run setup.bat or npm run build.");
                return;
            }

            string nodeExe = FindNodeExe();
            var psi = new ProcessStartInfo
            {
                FileName = nodeExe,
                Arguments = "\"" + _nodeScript + "\"",
                WorkingDirectory = _clientRoot,
                UseShellExecute = false,
                CreateNoWindow = true,
                WindowStyle = ProcessWindowStyle.Hidden,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                StandardOutputEncoding = Encoding.UTF8,
                StandardErrorEncoding = Encoding.UTF8
            };

            var proc = new Process
            {
                StartInfo = psi,
                EnableRaisingEvents = true
            };

            proc.OutputDataReceived += (s, e) => WriteLogLine(e.Data);
            proc.ErrorDataReceived += (s, e) => WriteLogLine(e.Data);
            proc.Exited += (s, e) =>
            {
                if (!_isExiting)
                {
                    Thread.Sleep(2000);
                    if (!_isExiting)
                    {
                        WriteLogLine("[OverWatch.exe] Daemon exited unexpectedly. Restarting...");
                        StartDaemonProcess();
                    }
                }
            };

            try
            {
                proc.Start();
                proc.BeginOutputReadLine();
                proc.BeginErrorReadLine();
                _daemonProc = proc;
            }
            catch (Exception ex)
            {
                WriteLogLine("[OverWatch.exe] Failed to start node.exe: " + ex.Message);
            }
        }

        private void StopDaemonProcess()
        {
            if (_daemonProc != null)
            {
                try
                {
                    if (!_daemonProc.HasExited)
                    {
                        _daemonProc.Kill();
                        _daemonProc.WaitForExit(2000);
                    }
                }
                catch { }
                finally
                {
                    _daemonProc.Dispose();
                    _daemonProc = null;
                }
            }
        }

        private void UpdateModeUI()
        {
            bool isSystemOnly = File.Exists(_disabledFlagPath);
            if (isSystemOnly)
            {
                _headerItem.Text = "OverWatch • System Only (Antigravity UI)";
                _modeToggleItem.Text = "Switch to Dock";
                _notifyIcon.Text = "OverWatch • System Only";
            }
            else
            {
                _headerItem.Text = "OverWatch • Dock Mode (Live)";
                _modeToggleItem.Text = "Switch to System Only";
                _notifyIcon.Text = "OverWatch • Dock Mode (Live)";
            }
        }

        private void OnToggleModeClicked(object sender, EventArgs e)
        {
            try
            {
                if (File.Exists(_disabledFlagPath))
                {
                    File.Delete(_disabledFlagPath);
                }
                else
                {
                    File.WriteAllText(_disabledFlagPath, "system-only", Encoding.UTF8);
                }
            }
            catch { }
            UpdateModeUI();
        }

        private void OnRestartClicked(object sender, EventArgs e)
        {
            ClearDaemonLog();
            StartDaemonProcess();
        }

        private void OnViewLogsClicked(object sender, EventArgs e)
        {
            try
            {
                if (!File.Exists(_logPath))
                {
                    File.WriteAllText(_logPath, "", Encoding.UTF8);
                }
                Process.Start("notepad.exe", "\"" + _logPath + "\"");
            }
            catch { }
        }

        private void OnExitClicked(object sender, EventArgs e)
        {
            _isExiting = true;
            StopDaemonProcess();
            ClearDaemonLog();
            _notifyIcon.Visible = false;
            _notifyIcon.Dispose();
            Application.Exit();
        }
    }
}
