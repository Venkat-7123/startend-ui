export type NavigationTab = 'explorer' | 'editor' | 'research' | 'output';

export type ActivityNav = 'files' | 'search' | 'plan' | 'agents' | 'design' | 'settings' | 'account';

export interface WorkspaceItem {
  id: string;
  name: string;
  path: string;
  timeAgo: string;
  colorType: 'cyan' | 'purple' | 'neutral';
  description?: string;
}

export interface FileNode {
  id: string;
  name: string;
  path: string;
  isFolder: boolean;
  isOpen?: boolean;
  children?: FileNode[];
  content?: string;
  language?: string;
}

export interface AgentLog {
  id: string;
  time: string;
  tag: 'INIT' | 'HTTP' | 'PARSE' | 'WARN' | 'PROC' | 'RECV' | 'GRAPH' | 'NODE' | 'UPDATE' | 'IDLE' | 'INFO' | 'TOKENS' | 'SYNTH' | 'SYNC' | 'OK' | string;
  tagColor?: string;
  content: string | string[];
  isWarning?: boolean;
  isBulletList?: boolean;
}

export interface AgentProcess {
  id: string;
  name: string;
  icon: string;
  role: string;
  modelBadge?: string;
  status: 'ACTIVE' | 'SYNTHESIZING' | 'WAITING' | 'IDLE' | 'COMPLETED';
  statusColor: 'cyan' | 'purple' | 'neutral' | 'green';
  logs: AgentLog[];
  showCursor?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  senderName?: string;
  text: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  syncedBadge?: boolean;
  actions?: {
    label: string;
    actionId: string;
    variant?: 'primary' | 'secondary';
  }[];
  timestamp: string;
}

export interface UIWireframeCard {
  id: string;
  title: string;
  hasImagePlaceholder: boolean;
  imagePlaceholderHeight: string;
  hasSubBars: boolean;
  subBarsCount: number;
  buttons: {
    label: string;
    variant: 'primary' | 'secondary' | 'ghost';
  }[];
  columnSpan: number;
}
