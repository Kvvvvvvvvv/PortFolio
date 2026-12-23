import type { SimpleIcon } from 'simple-icons';
import {
  siCplusplus,
  siDocker,
  siFastapi,
  siFlask,
  siGit,
  siJavascript,
  siJira,
  siLinux,
  siMediapipe,
  siNodedotjs,
  siOpencv,
  siOpenjdk,
  siOwasp,
  siPostman,
  siPython,
  siPytorch,
  siReact,
  siSqlite,
  siTypescript,
} from 'simple-icons';
import {
  AudioLines,
  Binary,
  Blocks,
  Boxes,
  BrainCircuit,
  Cloud,
  Cpu,
  Database,
  KeyRound,
  Layers,
  Network,
  Radar,
  Radio,
  ShieldCheck,
  Webhook,
} from 'lucide-react';

interface BrandIconEntry {
  icon: SimpleIcon;
  /** Use currentColor instead of brand hex when the brand hex is too dark for dark mode */
  adaptColor?: boolean;
  /** Override hex for better visibility on dark backgrounds */
  darkHex?: string;
}

const BRAND_ICONS: Record<string, BrandIconEntry> = {
  PyTorch: { icon: siPytorch },
  OpenCV: { icon: siOpencv },
  MediaPipe: { icon: siMediapipe },
  Python: { icon: siPython },
  Java: { icon: siOpenjdk, adaptColor: true },
  TypeScript: { icon: siTypescript },
  JavaScript: { icon: siJavascript },
  'C/C++': { icon: siCplusplus },
  FastAPI: { icon: siFastapi },
  Flask: { icon: siFlask },
  'Node.js': { icon: siNodedotjs },
  React: { icon: siReact },
  SQLite: { icon: siSqlite, darkHex: '38bdf8' },
  'OWASP Top 10': { icon: siOwasp, adaptColor: true },
  Docker: { icon: siDocker },
  Git: { icon: siGit },
  Linux: { icon: siLinux },
  Postman: { icon: siPostman },
  Jira: { icon: siJira },
};

const CONCEPT_ICONS: Record<string, typeof Cpu> = {
  ResNet18: Layers,
  BERT: BrainCircuit,
  PANNs: AudioLines,
  SQL: Database,
  'REST APIs': Webhook,
  WebSockets: Radio,
  'Cosmos DB': Database,
  'Network Security': ShieldCheck,
  Cryptography: KeyRound,
  'Threat Modeling': Radar,
  AWS: Cloud,
  'Data Structures & Algorithms': Binary,
  'Operating Systems': Cpu,
  'Computer Networks': Network,
  'System Design': Blocks,
  OOP: Boxes,
};

interface SkillIconProps {
  name: string;
}

export function SkillIcon({ name }: SkillIconProps) {
  const brand = BRAND_ICONS[name];
  if (brand) {
    const color = brand.adaptColor ? 'currentColor' : `#${brand.darkHex ?? brand.icon.hex}`;
    return (
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill={color}
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
      >
        <path d={brand.icon.path} />
      </svg>
    );
  }

  const ConceptIcon = CONCEPT_ICONS[name] ?? Cpu;
  return <ConceptIcon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />;
}
