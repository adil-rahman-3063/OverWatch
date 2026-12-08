import React from 'react';
import { Newspaper, ExternalLink, ArrowUpRight, ShieldCheck, Terminal, Cpu, Calendar, Clock, Sparkles } from 'lucide-react';
import { AdsterraBanner } from '../components/AdsterraBanner.tsx';

interface BlogArticle {
  id: string;
  title: string;
  category: string;
  badgeColor: string;
  date: string;
  readTime: string;
  excerpt: string;
  portfolioUrl: string;
  tags: string[];
  keyHighlights: string[];
}

interface BlogPageProps {
  onTabChange?: (tab: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onTabChange }) => {
  const articles: BlogArticle[] = [
    {
      id: 'run-nodejs-daemon-silently-windows-zero-console-flashes',
      title: 'How to Run a Node.js Daemon Silently on Windows (Zero Console Flashes with C# /target:winexe & windowsHide)',
      category: 'Windows Internals • Node.js Systems',
      badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30',
      date: 'December 8, 2026',
      readTime: '7 min read',
      excerpt:
        'Tired of cmd.exe or PowerShell windows flashing on Windows 11 when running a Node.js background service? Here is how we eliminated every console flash in OverWatch using a C# /target:winexe tray host, CreateNoWindow, windowsHide: true, and a PID lockfile.',
      portfolioUrl:
        'https://adilrahman.cc/blog/run-nodejs-daemon-silently-windows-zero-console-flashes?utm_source=overwatch&utm_medium=referral&utm_campaign=project_blog',
      tags: ['Node.js', 'Windows 11', 'C# WinExe', 'windowsHide', 'PID Lockfile'],
      keyHighlights: [
        'Why powershell.exe -WindowStyle Hidden still flashes a terminal window on Windows 11',
        'Compiling a native C# GUI tray host (OverWatch.exe) via csc.exe /target:winexe',
        'Enforcing windowsHide: true across all Node.js child_process exec/execFile/spawn calls',
        'Dual-layer single-instance protection with a Win32 Named Mutex and .overwatch.pid lockfile',
      ],
    },
    {
      id: 'windows-foreground-lock-bypass-attachthreadinput',
      title: 'Why SetForegroundWindow Fails on Windows 11 (And How to Bypass the Foreground Lock with AttachThreadInput)',
      category: 'Windows Internals • Win32 API',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      date: 'November 27, 2026',
      readTime: '9 min read',
      excerpt:
        'When building background services, daemons, or remote macros on Windows, SetForegroundWindow and AppActivate silently fail due to SPI_SETFOREGROUNDLOCKTIMEOUT. Here is how Windows NT blocks focus-stealing, and how we solved it using AttachThreadInput and targeted keystroke injection in OverWatch.',
      portfolioUrl:
        'https://adilrahman.cc/blog/windows-foreground-lock-bypass-attachthreadinput?utm_source=overwatch&utm_medium=referral&utm_campaign=project_blog',
      tags: ['Win32 API', 'AttachThreadInput', 'Windows 11', 'Foreground Lock', 'Antigravity IDE'],
      keyHighlights: [
        'Why Windows NT restricts background processes from stealing focus via SPI_SETFOREGROUNDLOCKTIMEOUT',
        'How AttachThreadInput attaches the daemon thread to the target IDE message queue to grant foreground rights',
        'Overcoming window minimization states with ShowWindow(SW_RESTORE) and thread synchronization',
        'Beaming mobile quick prompts with hardware-level keybd_event sequencing into Antigravity Chat',
      ],
    },
    {
      id: 'how-windows-defender-amsi-flagged-powershell-csharp',
      title: 'How Windows Defender AMSI Flagged My Desktop Companion as Malware (And Why I Replaced PowerShell with C#)',
      category: 'Windows Security • Native Systems',
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      date: 'November 26, 2026',
      readTime: '9 min read',
      excerpt:
        'When building OverWatch—a lightweight desktop companion and AI interlock—Windows Defender AMSI suddenly flagged my PowerShell screen capture as malware. Here is the deep dive into AMSI heuristic triggers, high-DPI scaling bugs, UTF-16LE corruption, and how writing a native 30ms C# engine solved it all.',
      portfolioUrl:
        'https://adilrahman.cc/blog/how-windows-defender-amsi-flagged-powershell-csharp?utm_source=overwatch&utm_medium=referral&utm_campaign=project_blog',
      tags: ['Windows Defender', 'AMSI Heuristics', 'C# Engine', 'PowerShell Security', 'OverWatch Screencap'],
      keyHighlights: [
        'How Windows Defender Antimalware Scan Interface (AMSI) heuristic engine flags in-memory P/Invoke declarations',
        'Fixing high-DPI monitor scaling bugs where CopyFromScreen captures only a quadrant on 125%/150% scaled displays',
        'Eliminating UTF-16LE CLI pipe corruption when streaming binary screen bitmaps to clipboard',
        'Engineering a standalone 30ms C# screencap.exe binary with zero runtime dependencies and 0% false positives',
      ],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">
            Engineering Journal
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-neutral-300 border border-neutral-800">
            Case Studies
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold text-white uppercase tracking-tight">
          OverWatch Engineering Deep Dives
        </h1>
        <p className="text-sm text-neutral-400 font-sans max-w-2xl leading-relaxed">
          Technical postmortems, architecture breakdowns, and systems programming deep dives written by creator{' '}
          <a
            href="https://adilrahman.cc?utm_source=overwatch&utm_medium=referral&utm_campaign=blog_author"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline font-mono"
          >
            Adil Rahman
          </a>{' '}
          documenting the creation of OverWatch.
        </p>

        {/* AI / Reader Quick Summary Box */}
        <div className="p-4 rounded-xl bg-[#07070a] border border-[#1a1a24] text-xs font-sans text-neutral-300">
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-semibold block mb-1">
            Author's Note • Full Articles on Portfolio
          </span>
          <p className="leading-relaxed text-neutral-400">
            The articles below were written specifically about the engineering challenges behind OverWatch—including Win32 thread input synchronization, Windows 11 foreground lock bypasses, and AMSI antimalware heuristics. Click through any card to read the full, unabridged technical guide on Adil's personal engineering blog.
          </p>
        </div>
      </div>

      {/* Articles List */}
      <div className="space-y-8">
        {articles.map((article) => (
          <article
            key={article.id}
            className="p-6 sm:p-8 rounded-2xl bg-[#08080a] border border-[#1b1b24] hover:border-neutral-700 transition-all space-y-6 group"
          >
            {/* Top Meta Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-neutral-500">
              <div className="flex items-center gap-2.5">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] border ${article.badgeColor}`}>
                  {article.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-neutral-600" />
                  <span>{article.date}</span>
                </span>
              </div>
              <div className="flex items-center gap-1 text-neutral-400">
                <Clock className="w-3 h-3" />
                <span>{article.readTime}</span>
              </div>
            </div>

            {/* Article Title */}
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-mono font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug">
                <a
                  href={`/blog/${article.id}`}
                  onClick={(e) => {
                    if (onTabChange) {
                      e.preventDefault();
                      const tabMap: Record<string, string> = {
                        'run-nodejs-daemon-silently-windows-zero-console-flashes': 'blog-silent-daemon',
                        'windows-foreground-lock-bypass-attachthreadinput': 'blog-foreground-lock',
                        'how-windows-defender-amsi-flagged-powershell-csharp': 'blog-amsi-csharp',
                      };
                      onTabChange(tabMap[article.id] || 'blog');
                    }
                  }}
                  className="focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white rounded cursor-pointer"
                >
                  {article.title}
                </a>
              </h2>
              <p className="text-sm font-sans text-neutral-400 leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            {/* Key Engineering Highlights */}
            <div className="p-4 rounded-xl bg-black/60 border border-[#14141c] space-y-2.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 font-semibold block">
                Key Technical Takeaways:
              </span>
              <ul className="space-y-1.5 font-sans text-xs text-neutral-300">
                {article.keyHighlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    <span className="leading-relaxed">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags & Action Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#14141c]">
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#121218] border border-[#202028] text-neutral-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <a
                  href={`/blog/${article.id}`}
                  onClick={(e) => {
                    if (onTabChange) {
                      e.preventDefault();
                      const tabMap: Record<string, string> = {
                        'run-nodejs-daemon-silently-windows-zero-console-flashes': 'blog-silent-daemon',
                        'windows-foreground-lock-bypass-attachthreadinput': 'blog-foreground-lock',
                        'how-windows-defender-amsi-flagged-powershell-csharp': 'blog-amsi-csharp',
                      };
                      onTabChange(tabMap[article.id] || 'blog');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-neutral-200 text-black font-mono font-semibold text-xs transition-all shadow-sm active:scale-95 group/btn cursor-pointer"
                >
                  <span>Read Deep Dive</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>

                <a
                  href={article.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#121218] hover:bg-[#1a1a24] border border-[#222230] text-neutral-300 hover:text-white font-mono text-xs transition-colors"
                  title="Read full article on creator's portfolio"
                >
                  <span>Portfolio</span>
                  <ExternalLink className="w-3 h-3 text-neutral-500" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Portfolio Cross-Link Banner */}
      <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#0c0c12] to-[#08080c] border border-[#1e1e28] space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <h3 className="font-mono font-bold text-white text-base uppercase">
            Looking for More Architecture Deep Dives?
          </h3>
        </div>
        <p className="text-xs sm:text-sm font-sans text-neutral-400 leading-relaxed max-w-2xl">
          Adil writes extensively on client-side WebAssembly, high-throughput media transcoding engines, cloud archival patterns, and distributed edge architectures. Visit the full portfolio blog for 14+ comprehensive technical breakdowns.
        </p>
        <div className="pt-2">
          <a
            href="https://adilrahman.cc/blog?utm_source=overwatch&utm_medium=referral&utm_campaign=all_blogs"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#14141c] hover:bg-[#1c1c28] border border-[#262634] text-white font-mono text-xs font-semibold transition-all"
          >
            <Newspaper className="w-3.5 h-3.5 text-neutral-400" />
            <span>Browse All 14 Blogs at adilrahman.cc/blog</span>
            <ExternalLink className="w-3 h-3 text-neutral-500" />
          </a>
        </div>
      </section>

      {/* Monetag / Adsterra Sponsor Banner */}
      <AdsterraBanner />
    </div>
  );
};
