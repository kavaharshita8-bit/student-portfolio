import {
  Clapperboard,
  Container,
  Cpu,
  Database,
  Film,
  GitBranch,
  Github,
  Globe,
  Layers,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Wand2,
} from 'lucide-react';

export function TechGlyph({ id, size = 24, className = '' }) {
  switch (id) {
    case 'react':
      return (
        <svg viewBox="-11.5 -10.23 23 20.46" width={size} height={size} className={className} aria-hidden="true">
          <circle cx="0" cy="0" r="2.05" fill="#58C4DC" />
          <g stroke="#58C4DC" strokeWidth="1.2" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <text x="13" y="19" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="13" fill="#000000" textAnchor="middle">
            JS
          </text>
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path
            fill="#10B981"
            d="M12 2C11.5 2 6 7 6 12c0 4.5 3.5 8.5 6 10 2.5-1.5 6-5.5 6-10 0-5-5.5-10-6-10zm0 17.5c-1.5-1.3-3.5-4.3-3.5-7.5 0-2.5 2.3-5.5 3.5-7 1.2 1.5 3.5 4.5 3.5 7 0 3.2-2 6.2-3.5 7.5z"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.002 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.513 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"
          />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path
            d="M12 2c-5.52 0-6 1.5-6 4v2h6V9H6c-3 0-4 1.5-4 4.5s1 4.5 4 4.5h2v-2.5c0-2 1.5-3 3.5-3h4.5c2.5 0 4-1.5 4-4v-2.5c0-2.5-1.5-4-4-4h-4zm0 2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z"
            fill="#38BDF8"
          />
          <path
            d="M12 22c5.52 0 6-1.5 6-4v-2h-6v-1h6c3 0 4-1.5 4-4.5s-1-4.5-4-4.5h-2v2.5c0 2-1.5 3-3.5 3H8c-2.5 0-4 1.5-4 4v2.5c0 2.5 1.5 4 4 4h4zm0-2c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"
            fill="#FFE675"
          />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c4.15 0 7.73-2.53 9.25-6.13l-1.84-.74C18.12 17.58 15.29 19.5 12 19.5c-4.14 0-7.5-3.36-7.5-7.5S7.86 4.5 12 4.5c3.29 0 6.12 1.92 7.41 4.37l1.84-.74C19.73 4.53 16.15 2 12 2zm8 8v1.5h-1.5V13H20v1.5h1.5V13H23v-1.5h-1.5V10H20zm-5 0v1.5h-1.5V13H15v1.5h1.5V13H18v-1.5h-1.5V10H15z"
            fill="#60A5FA"
          />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path
            d="M12 2C6.48 2 2 3.8 2 6v12c0 2.2 4.48 4 10 4s10-1.8 10-4V6c0-2.2-4.48-4-10-4zm0 2c4.42 0 8 1.34 8 3s-3.58 3-8 3-8-1.34-8-3 3.58-3 8-3zm8 14c0 1.66-3.58 3-8 3s-8-1.34-8-3v-3.5c1.47 1 4.55 1.5 8 1.5s6.53-.5 8-1.5V18zm0-5c0 1.66-3.58 3-8 3s-8-1.34-8-3V9.5c1.47 1 4.55 1.5 8 1.5s6.53-.5 8-1.5V13z"
            fill="#0EA5E9"
          />
        </svg>
      );
    case 'oops':
      return <Cpu style={{ width: size, height: size }} className={`text-violet-400 ${className}`} aria-hidden="true" />;
    case 'html':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path
            d="M3 2l1.6 17.8L12 22l7.4-2.2L21 2H3zm13.8 6H8.5l.2 2.3h7.9l-.6 6.3-4 1.2-4-1.2-.2-2.7h2.2l.1 1.3 1.9.6 1.9-.6.3-2.5H6.2L5.6 5.8h11.4l-.2 2.2z"
            fill="#E34F26"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
          <path
            d="M3 2l1.6 17.8L12 22l7.4-2.2L21 2H3zm15 4.3l-.2 2H8.3l.2 2.3h9.3l-.6 6.3-4 1.2-4-1.2-.2-2.7h2.2l.1 1.3 1.9.6 1.9-.6.3-2.5H6.2L5.8 4.1h12.2z"
            fill="#2965F1"
          />
        </svg>
      );
    case 'django':
      return <Layers style={{ width: size, height: size }} className={`text-emerald-400 ${className}`} aria-hidden="true" />;
    case 'nextjs':
      return <Globe style={{ width: size, height: size }} className={`text-slate-800 ${className}`} aria-hidden="true" />;
    case 'redux':
      return <Cpu style={{ width: size, height: size }} className={`text-purple-600 ${className}`} aria-hidden="true" />;
    case 'nodejs':
      return <Server style={{ width: size, height: size }} className={`text-green-600 ${className}`} aria-hidden="true" />;
    case 'express':
      return <Terminal style={{ width: size, height: size }} className={`text-slate-700 ${className}`} aria-hidden="true" />;
    case 'supabase':
      return <Database style={{ width: size, height: size }} className={`text-emerald-600 ${className}`} aria-hidden="true" />;
    case 'restapi':
      return <Globe style={{ width: size, height: size }} className={`text-pink-600 ${className}`} aria-hidden="true" />;
    case 'ai-video':
      return <Film style={{ width: size, height: size }} className={`text-pink-600 ${className}`} aria-hidden="true" />;
    case 'video-editing':
      return <Clapperboard style={{ width: size, height: size }} className={`text-amber-600 ${className}`} aria-hidden="true" />;
    case 'prompt-engineering':
      return <Wand2 style={{ width: size, height: size }} className={`text-violet-600 ${className}`} aria-hidden="true" />;
    case 'ai-content':
      return <Sparkles style={{ width: size, height: size }} className={`text-sky-600 ${className}`} aria-hidden="true" />;
    case 'graphic-design':
      return <Palette style={{ width: size, height: size }} className={`text-pink-500 ${className}`} aria-hidden="true" />;
    case 'git':
      return <GitBranch style={{ width: size, height: size }} className={`text-orange-600 ${className}`} aria-hidden="true" />;
    case 'github':
      return <Github style={{ width: size, height: size }} className={`text-slate-800 ${className}`} aria-hidden="true" />;
    case 'docker':
      return <Container style={{ width: size, height: size }} className={`text-sky-600 ${className}`} aria-hidden="true" />;
    default:
      return <Sparkles style={{ width: size, height: size }} className={`text-accent-violet ${className}`} aria-hidden="true" />;
  }
}
