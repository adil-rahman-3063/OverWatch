import React from 'react';
import { ArrowLeft, ArrowUpRight, Calendar, Clock, ExternalLink, ShieldCheck, Terminal, Cpu, CheckCircle2, AlertTriangle, Layers, BookOpen } from 'lucide-react';
import { AdsterraBanner } from '../components/AdsterraBanner.tsx';

interface BlogPostPageProps {
  slug:
    | 'run-nodejs-daemon-silently-windows-zero-console-flashes'
    | 'windows-foreground-lock-bypass-attachthreadinput'
    | 'how-windows-defender-amsi-flagged-powershell-csharp';
  onTabChange: (tab: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({ slug, onTabChange }) => {
  const isSilentDaemon = slug === 'run-nodejs-daemon-silently-windows-zero-console-flashes';
  const isForegroundLock = slug === 'windows-foreground-lock-bypass-attachthreadinput';

  const post = isSilentDaemon
    ? {
        id: 'run-nodejs-daemon-silently-windows-zero-console-flashes',
        title: 'How to Run a Node.js Daemon Silently on Windows (Zero Console Flashes with C# /target:winexe & windowsHide)',
        category: 'Windows Internals • Node.js Systems',
        badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
        date: 'December 8, 2026',
        readTime: '7 min read',
        author: 'Adil Rahman',
        portfolioUrl:
          'https://adilrahman.cc/blog/run-nodejs-daemon-silently-windows-zero-console-flashes?utm_source=overwatch&utm_medium=referral&utm_campaign=project_blog_deepdive',
        excerpt:
          'Tired of cmd.exe or PowerShell windows flashing on Windows 11 when running a Node.js background service? Here is how we eliminated every console flash in OverWatch using a C# /target:winexe tray host, CreateNoWindow, windowsHide: true, and a PID lockfile.',
      }
    : isForegroundLock
    ? {
        id: 'windows-foreground-lock-bypass-attachthreadinput',
        title: 'Why SetForegroundWindow Fails on Windows 11 (And How to Bypass the Foreground Lock with AttachThreadInput)',
        category: 'Windows Internals • Win32 API',
        badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
        date: 'November 27, 2026',
        readTime: '9 min read',
        author: 'Adil Rahman',
        portfolioUrl: 'https://adilrahman.cc/blog/windows-foreground-lock-bypass-attachthreadinput?utm_source=overwatch&utm_medium=referral&utm_campaign=project_blog_deepdive',
        excerpt:
          'When building background services, daemons, or remote macros on Windows, SetForegroundWindow and AppActivate silently fail due to SPI_SETFOREGROUNDLOCKTIMEOUT. Here is how Windows NT blocks focus-stealing, and how we solved it using AttachThreadInput and targeted keystroke injection in OverWatch.',
      }
    : {
        id: 'how-windows-defender-amsi-flagged-powershell-csharp',
        title: 'How Windows Defender AMSI Flagged My Desktop Companion as Malware (And Why I Replaced PowerShell with C#)',
        category: 'Windows Security • Native Systems',
        badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
        date: 'November 26, 2026',
        readTime: '9 min read',
        author: 'Adil Rahman',
        portfolioUrl: 'https://adilrahman.cc/blog/how-windows-defender-amsi-flagged-powershell-csharp?utm_source=overwatch&utm_medium=referral&utm_campaign=project_blog_deepdive',
        excerpt:
          'When building OverWatch—a lightweight desktop companion and AI interlock—Windows Defender AMSI suddenly flagged my PowerShell screen capture as malware. Here is the deep dive into AMSI heuristic triggers, high-DPI scaling bugs, UTF-16LE corruption, and how writing a native 30ms C# engine solved it all.',
      };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Navigation & Back Button */}
      <div className="flex items-center justify-between gap-4 border-b border-[#161622] pb-6">
        <button
          onClick={() => onTabChange('blog')}
          className="inline-flex items-center gap-2 font-mono text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to All OverWatch Blogs</span>
        </button>

        <a
          href={post.portfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <span>Read on adilrahman.cc</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>

      {/* Article Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] border ${post.badgeColor}`}>
            {post.category}
          </span>
          <span className="flex items-center gap-1 text-neutral-500">
            <Calendar className="w-3 h-3" />
            <span>{post.date}</span>
          </span>
          <span className="flex items-center gap-1 text-neutral-500">
            <Clock className="w-3 h-3" />
            <span>{post.readTime}</span>
          </span>
          <span className="text-neutral-500">•</span>
          <span className="text-neutral-400">By {post.author}</span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-mono font-bold text-white tracking-tight leading-tight">
          {post.title}
        </h1>

        <p className="text-sm sm:text-base text-neutral-400 font-sans leading-relaxed">
          {post.excerpt}
        </p>

        {/* Quick Author Citation Box */}
        <div className="p-4 rounded-xl bg-[#08080c] border border-[#1a1a24] text-xs font-sans text-neutral-300 flex items-start gap-3">
          <Terminal className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
          <div className="space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-semibold block">
              Case Study Context • OverWatch Engine Internals
            </span>
            <p className="text-neutral-400 leading-relaxed">
              This case study documents a real production problem encountered during the development of OverWatch. The full, unabridged article with interactive diagrams and benchmarks is published on{' '}
              <a href={post.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-white underline">
                Adil's engineering portfolio
              </a>.
            </p>
          </div>
        </div>
      </header>

      {/* Content Body */}
      {isSilentDaemon ? (
        <div className="space-y-10 text-sm font-sans text-neutral-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-cyan-400">01.</span> The Problem: Console Window Flashes on Windows 11
            </h2>
            <p>
              When running a background Node.js daemon through scripting wrappers (<code className="text-white">wscript.exe</code> → <code className="text-white">silent-launch.vbs</code> → <code className="text-white">tray.ps1</code> → <code className="text-white">cmd.exe /c node dist\index.js</code>), Windows 11 with Windows Terminal still allocates a brief terminal host window before hidden flags take effect.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-cyan-400">02.</span> Native C# GUI Tray Host (<code className="text-white">/target:winexe</code>)
            </h2>
            <p>
              Compiling <code className="text-white">OverWatchTray.cs</code> with <code className="text-white">csc.exe /target:winexe</code> targets the Windows GUI subsystem instead of the Console subsystem, so Windows never allocates a console window. Inside C#, <code className="text-white">node.exe dist\index.js</code> is launched directly with <code className="text-white">CreateNoWindow = true</code> and <code className="text-white">UseShellExecute = false</code>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-cyan-400">03.</span> <code className="text-white">windowsHide: true</code> & Dual-Layer Locking
            </h2>
            <ul className="text-xs space-y-1.5 list-disc list-inside text-neutral-400">
              <li><strong>Subprocess Hiding:</strong> Every <code className="text-white">exec</code>, <code className="text-white">execFile</code>, and <code className="text-white">spawn</code> call in Node.js passes <code className="text-white">windowsHide: true</code>.</li>
              <li><strong>Win32 Named Mutex:</strong> <code className="text-white">OverWatch.exe</code> acquires <code className="text-white">Global\OverWatchTraySingleton</code> so duplicate tray instances exit immediately.</li>
              <li><strong>PID Lockfile:</strong> <code className="text-white">client/.overwatch.pid</code> ensures only one Node.js daemon process runs at a time.</li>
            </ul>
          </section>
        </div>
      ) : isForegroundLock ? (
        <div className="space-y-10 text-sm font-sans text-neutral-300 leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-emerald-400">01.</span> The Problem: Why Background Automation Fails to Steal Focus
            </h2>
            <p>
              When a user beams an agent prompt like <code className="text-white">"Continue with the next step"</code> from their MagSafe desk dock, OverWatch must activate the IDE window, focus the agent chat box, paste the clipboard, and simulate an Enter keypress.
            </p>
            <p>
              However, on Windows 10 and Windows 11, calling <code className="text-white">SetForegroundWindow(hWnd)</code> or Wscript's <code className="text-white">AppActivate()</code> from a background Node.js daemon silently fails. Instead of popping the window to the front, Windows merely <strong>flashes the taskbar icon orange</strong>.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3 p-5 rounded-xl bg-[#0c0c12] border border-[#1c1c28]">
            <h3 className="text-base font-mono font-bold text-amber-400 uppercase flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Windows NT Internals: SPI_SETFOREGROUNDLOCKTIMEOUT
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Windows NT enforces a strict anti-focus-stealing security policy governed by <code className="text-white">SPI_SETFOREGROUNDLOCKTIMEOUT</code> (default: 200,000 milliseconds). A background process is forbidden from taking foreground focus unless:
            </p>
            <ul className="text-xs space-y-1.5 list-disc list-inside text-neutral-400">
              <li>The calling process is already the current foreground window.</li>
              <li>The process received the last mouse or keyboard input event.</li>
              <li>No process currently has active input focus.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-emerald-400">02.</span> The Breakthrough: Win32 Thread Input Attachment
            </h2>
            <p>
              To bypass this lock cleanly without modifying Windows system registry values, OverWatch utilizes the Win32 <code className="text-white">AttachThreadInput</code> API:
            </p>
            <div className="p-4 rounded-xl bg-black border border-[#1e1e28] font-mono text-xs overflow-x-auto text-neutral-300">
              <pre>{`// 1. Get the thread ID of the background daemon
uint currentThread = (uint)AppDomain.GetCurrentThreadId();

// 2. Identify the thread that owns the target IDE window
uint forePid;
IntPtr foreHwnd = GetForegroundWindow();
uint foreThread = GetWindowThreadProcessId(foreHwnd, out forePid);

// 3. Temporarily attach input message queues
AttachThreadInput(currentThread, foreThread, true);

// 4. SetForegroundWindow succeeds with 100% reliability
SetForegroundWindow(targetHWnd);

// 5. Detach thread input
AttachThreadInput(currentThread, foreThread, false);`}</pre>
            </div>
            <p>
              By attaching the threads, Windows treats the background service as a cooperative input partner with the active desktop session, granting unconditional foreground rights.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-emerald-400">03.</span> Antigravity IDE Keybinding Resolution
            </h2>
            <p>
              In Antigravity IDE, Google engineers registered a dedicated command: <code className="text-white">antigravity.toggleChatFocus</code> on primary keycode <code className="text-white">2090</code> (<code className="text-white">Ctrl + L</code>) with <code className="text-white">when: Ai.focus.toNegated()</code>.
            </p>
            <p>
              To prevent keystrokes from being trapped inside the integrated terminal, OverWatch dispatches:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-xs font-mono text-neutral-300">
              <li><code className="text-white">VK_ESCAPE</code> — Clears any active menu bar or modal popup.</li>
              <li><code className="text-white">Ctrl + 1</code> — Shifts focus out of the terminal into the editor group.</li>
              <li><code className="text-white">Ctrl + L</code> — Triggers <code className="text-white">antigravity.toggleChatFocus</code> to open and focus the chat.</li>
              <li><code className="text-white">Ctrl + V</code> — Pastes the beamed prompt with 300ms React/Lexical commit delay.</li>
              <li><code className="text-white">VK_RETURN</code> — Submits the prompt to the AI agent.</li>
            </ol>
          </section>
        </div>
      ) : (
        <div className="space-y-10 text-sm font-sans text-neutral-300 leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-amber-400">01.</span> The Sudden Crash: Windows Defender AMSI False Positive
            </h2>
            <p>
              OverWatch features a "Screen to Clip" desktop macro that lets users capture their active laptop display and beam it directly onto the Windows clipboard for instant pasting.
            </p>
            <p>
              Initially, this was implemented with an inline PowerShell script declaring GDI+ P/Invoke signatures (<code className="text-white">user32.dll</code>, <code className="text-white">gdi32.dll</code>, <code className="text-white">SetProcessDPIAware</code>).
            </p>
            <p>
              During testing, Windows Defender suddenly triggered with a red toast:
              <br />
              <strong className="text-rose-400">"Threat blocked: Trojan:PowerShell/MalScript. ScriptContainedMaliciousContent"</strong>.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3 p-5 rounded-xl bg-[#0c0c12] border border-[#1c1c28]">
            <h3 className="text-base font-mono font-bold text-emerald-400 uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              What is AMSI and Why Did It Trigger?
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Windows Antimalware Scan Interface (AMSI) monitors in-memory PowerShell invocations in real time. Because common malware families use in-memory P/Invoke to inject shellcode and spy on screen contents, AMSI's heuristic detection flagged OverWatch's inline C# compilation as potential spyware.
            </p>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-amber-400">02.</span> The High-DPI Display Scaling Trap
            </h2>
            <p>
              Even when AMSI didn't block execution, <code className="text-white">CopyFromScreen</code> was broken on high-resolution displays. On a 4K laptop monitor set to 150% Windows display scaling, PowerShell ran in DPI-unaware mode, causing screenshots to capture only the top-left quadrant of the screen while stretching it across the full bitmap.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-lg font-mono font-bold text-white uppercase flex items-center gap-2">
              <span className="text-amber-400">03.</span> The Solution: Standalone 30ms Native C# Engine (screencap.exe)
            </h2>
            <p>
              Instead of fighting AMSI heuristics inside PowerShell, we built a standalone C# console application compiled via Windows built-in <code className="text-white">csc.exe</code>:
            </p>
            <ul className="text-xs space-y-1.5 list-disc list-inside text-neutral-400">
              <li><strong>Zero Dependencies:</strong> Compiled with the .NET Framework compiler included with every Windows installation.</li>
              <li><strong>DPI-Aware:</strong> Sets <code className="text-white">SetProcessDpiAwareness(PROCESS_PER_MONITOR_DPI_AWARE)</code> before capturing coordinates.</li>
              <li><strong>Direct Clipboard Writing:</strong> Uses Win32 <code className="text-white">OpenClipboard</code> and <code className="text-white">SetClipboardData(CF_BITMAP)</code> directly, eliminating UTF-16LE CLI pipe corruption.</li>
              <li><strong>Zero False Positives:</strong> Recognized by Windows Defender as a clean signed executable, dropping execution time from 450ms down to 28ms.</li>
            </ul>
          </section>
        </div>
      )}

      {/* Portfolio CTA Box */}
      <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0c0c12] via-[#101018] to-[#0c0c12] border border-[#20202c] space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-emerald-400" />
          <h3 className="font-mono font-bold text-white text-lg">
            Read the Full Unabridged Engineering Article
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-neutral-400 font-sans leading-relaxed">
          The full article on Adil's portfolio contains the complete benchmark comparisons, code snippets, thread synchronization race condition postmortems, and community feedback.
        </p>
        <div className="pt-2 flex flex-wrap items-center gap-3 font-mono text-xs">
          <a
            href={post.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white hover:bg-neutral-200 text-black font-semibold transition-all shadow-md active:scale-95"
          >
            <span>Read on adilrahman.cc</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            onClick={() => onTabChange('blog')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#14141c] hover:bg-[#1a1a24] border border-[#262634] text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            <span>Browse More OverWatch Blogs</span>
          </button>
        </div>
      </section>

      {/* Monetag Sponsor Banner */}
      <AdsterraBanner />
    </article>
  );
};
