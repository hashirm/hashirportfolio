import {
  Code2,
  Database,
  Figma,
  FileCode2,
  GitBranch,
  Layers,
  Palette,
  Terminal,
} from 'lucide-react';

export function SkillIcon({ type, className = 'w-4 h-4' }) {
  switch (type) {
    case 'html5':
    case 'css3':
    case 'sass':
    case 'tailwind':
    case 'bootstrap':
      return <FileCode2 className={className} />;
    case 'js':
    case 'react':
    case 'nextjs':
      return <Code2 className={className} />;
    case 'nodejs':
      return <Terminal className={className} />;
    case 'mongodb':
      return <Database className={className} />;
    case 'github':
      return <GitBranch className={className} />;
    case 'figma':
      return <Figma className={className} />;
    case 'design':
      return <Palette className={className} />;
    default:
      return <Layers className={className} />;
  }
}

export function SkypeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.069 18.874c-4.023 0-5.82-1.979-5.82-3.464 0-.765.561-1.296 1.333-1.296 1.723 0 1.273 2.477 4.487 2.477 1.641 0 2.55-.895 2.55-1.811 0-.551-.269-1.16-1.354-1.429l-3.576-.895c-2.88-.724-3.403-2.286-3.403-3.751 0-3.047 2.861-4.191 5.549-4.191 2.477 0 5.393 1.373 5.393 3.199 0 .784-.688 1.24-1.453 1.24-1.469 0-1.198-2.037-4.164-2.037-1.469 0-2.292.664-2.292 1.617 0 .953 1.16 1.264 2.159 1.491l2.637.59c2.899.648 3.632 2.345 3.632 3.943 0 2.456-1.905 4.316-5.678 4.316m11.18-4.53c.171-.761.264-1.552.264-2.364 0-6.256-5.119-11.33-11.434-11.33-.819 0-1.617.089-2.386.256A6.564 6.564 0 0 0 6.57 0C2.941 0 0 2.917 0 6.515c0 1.224.342 2.369.935 3.347a11.27 11.27 0 0 0-.259 2.118c0 6.257 5.119 11.33 11.434 11.33.788 0 1.557-.082 2.3-.234A6.57 6.57 0 0 0 17.43 24C21.059 24 24 21.083 24 17.485a6.45 6.45 0 0 0-.751-3.141" />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.031 2C6.514 2 2.029 6.485 2.029 12.002c0 1.763.461 3.485 1.336 5.002L2 22l5.125-1.344a9.95 9.95 0 0 0 4.906 1.272h.004c5.516 0 10.002-4.486 10.002-10.002C22.037 6.485 17.547 2 12.031 2zm5.826 14.122c-.246.691-1.436 1.321-1.988 1.404-.507.076-1.164.108-1.878-.118-.434-.138-.991-.322-1.703-.629-2.997-1.293-4.953-4.316-5.102-4.514-.148-.198-1.217-1.619-1.217-3.089 0-1.471.771-2.193 1.044-2.492.273-.298.596-.373.795-.373.199 0 .398.002.572.011.183.009.429-.07.671.512.248.597.845 2.063.92 2.212.075.149.124.323.025.522-.099.199-.149.323-.298.497-.149.174-.313.389-.447.522-.149.149-.304.311-.131.609.174.298.773 1.275 1.66 2.066 1.14 1.017 2.101 1.332 2.399 1.481.298.149.472.124.646-.075.174-.199.746-.87.945-1.168.199-.298.398-.249.671-.149.274.099 1.74.821 2.038.97.298.149.497.224.572.348.075.125.075.722-.171 1.413z" />
    </svg>
  );
}

export function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
    </svg>
  );
}
