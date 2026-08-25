export type NavigationTab = 'explorer' | 'pipeline' | 'editor' | 'research' | 'output';

export type ActivityNav = 'files' | 'search' | 'plan' | 'agents' | 'design' | 'settings' | 'account';

export type StageId = 'research' | 'planning' | 'ui-design' | 'frontend';

export type ExecutionStatus = 'NOT_STARTED' | 'RUNNING' | 'COMPLETED';
export type ValidationStatus = 'NOT_VALIDATED' | 'VALIDATING' | 'VALIDATED' | 'FAILED';
export type ApprovalStatus = 'NOT_REQUIRED' | 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED' | 'CHANGES_REQUESTED';

export type DeliverableType =
  | 'research-summary'
  | 'tech-recommendations'
  | 'research-sources'
  | 'api-facts'
  | 'app-structure'
  | 'requirements'
  | 'user-stories'
  | 'milestones'
  | 'technical-decisions'
  | 'page-inventory'
  | 'design-tokens'
  | 'component-inventory'
  | 'responsive-specs'
  | 'code-manifest'
  | 'requirement-mapping'
  | 'approved-build';

export interface DeliverableItem {
  id: string;
  stageId: StageId;
  type: DeliverableType;
  title: string;
  version: number;
  createdAt: string;
  validationStatus: ValidationStatus;
  approvalStatus: ApprovalStatus;
  content: any;
  tags?: string[];
}

export interface ValidationCheckItem {
  id: string;
  name: string;
  category: string;
  status: 'PASSED' | 'FAILED' | 'WARNING';
  details: string;
  filePath?: string;
  lineNumber?: number;
  fixSuggestion?: string;
}

export interface ValidationReport {
  id: string;
  stageId: StageId;
  version: number;
  timestamp: string;
  overallStatus: ValidationStatus;
  summary: string;
  checks: ValidationCheckItem[];
}

export interface StageVersionSnapshot {
  version: number;
  timestamp: string;
  summary: string;
  deliverables: DeliverableItem[];
  validationReport: ValidationReport;
  approvalStatus: ApprovalStatus;
  reviewedBy?: string;
  comment?: string;
}

export interface AgentLog {
  id: string;
  time: string;
  tag: 'INIT' | 'HTTP' | 'PARSE' | 'WARN' | 'PROC' | 'RECV' | 'GRAPH' | 'NODE' | 'UPDATE' | 'IDLE' | 'INFO' | 'TOKENS' | 'SYNTH' | 'SYNC' | 'OK' | 'DIRECTIVE' | string;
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
  statusColor: 'cyan' | 'neutral' | 'green';
  logs: AgentLog[];
  showCursor?: boolean;
}

export interface PipelineStage {
  id: StageId;
  order: number;
  name: string;
  subtitle: string;
  description: string;
  agentName: string;
  agentRole: string;
  agentId: string;
  modelBadge: string;
  inputContext: string;
  executionStatus: ExecutionStatus;
  validationStatus: ValidationStatus;
  approvalStatus: ApprovalStatus;
  currentVersion: number;
  isLocked: boolean;
  deliverables: DeliverableItem[];
  validationReport: ValidationReport;
  versionHistory: StageVersionSnapshot[];
  agentTelemetry: AgentProcess;
}

export interface WorkspaceItem {
  id: string;
  name: string;
  path: string;
  timeAgo: string;
  colorType: 'cyan' | 'neutral';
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
