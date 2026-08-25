/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  ActivityNav,
  WorkspaceItem,
  FileNode,
  ChatMessage,
  AgentProcess,
  PipelineStage,
  StageId,
  StageVersionSnapshot,
} from './types';
import {
  INITIAL_WORKSPACES,
  INITIAL_FILES,
  INITIAL_AGENTS,
  INITIAL_PIPELINE_STAGES,
  EXPLORER_CHAT_MESSAGES,
  EDITOR_CHAT_MESSAGES,
} from './data/mockData';
import { Code2, Home, CheckCircle2 } from 'lucide-react';
import { FileIcon } from './components/common/FileTreeIcons';
import { TopBar } from './components/layout/TopBar';
import { SideNav } from './components/layout/SideNav';
import { StatusBar } from './components/layout/StatusBar';
import { WelcomeOriginView } from './components/views/WelcomeOriginView';
import { ExplorerCodeView } from './components/views/ExplorerCodeView';
import { StageMarkdownDocument } from './components/views/StageMarkdownDocument';
import { ResearchLogsView } from './components/views/ResearchLogsView';
import { OutputRuntimeView } from './components/views/OutputRuntimeView';
import { ExplorerSidebar } from './components/sidebars/ExplorerSidebar';
import { SearchSidebar } from './components/sidebars/SearchSidebar';
import { PlanSidebar } from './components/sidebars/PlanSidebar';
import { AgentsSidebar } from './components/sidebars/AgentsSidebar';
import { AICopilotSidebar } from './components/sidebars/AICopilotSidebar';
import { SettingsModal } from './components/modals/SettingsModal';
import { VersionHistoryModal, SnapshotItem } from './components/modals/VersionHistoryModal';
import { AccountModal } from './components/modals/AccountModal';
import { BranchSwitcherModal } from './components/modals/BranchSwitcherModal';
import { OpenFolderModal } from './components/modals/OpenFolderModal';
import { NewProjectModal } from './components/modals/NewProjectModal';
import { AiAgentPromptModal } from './components/modals/AiAgentPromptModal';
import { DeployModal } from './components/modals/DeployModal';

export default function App() {
  // Navigation state - INITIAL SCREEN IS WELCOME ORIGIN
  const [activeNav, setActiveNav] = useState<ActivityNav>('files');
  const [isOriginScreen, setIsOriginScreen] = useState<boolean>(true);

  // IDE Layout state
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(true);
  const [isMinimapEnabled, setIsMinimapEnabled] = useState<boolean>(false);
  const [isWordWrapEnabled, setIsWordWrapEnabled] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<string>('13px');
  const [gitBranch, setGitBranch] = useState<string>('main');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Workspace & Files state
  const [workspaces, setWorkspaces] = useState<WorkspaceItem[]>(INITIAL_WORKSPACES);
  const [currentWorkspace, setCurrentWorkspace] = useState<WorkspaceItem>(INITIAL_WORKSPACES[0]);
  const [files, setFiles] = useState<FileNode[]>(INITIAL_FILES);

  // Sequential 4-Stage Pipeline Workflow State
  const [stages, setStages] = useState<Record<StageId, PipelineStage>>(INITIAL_PIPELINE_STAGES);
  const [activeStageId, setActiveStageId] = useState<StageId>('planning');

  // Default selected file: planning.md (Stage 2) or App.tsx
  const planningFile =
    files[0]?.children?.[1] ||
    files[1]?.children?.[0]?.children?.[0] ||
    files[0];
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(planningFile);
  const [openFiles, setOpenFiles] = useState<FileNode[]>([planningFile]);

  // Chat messages state
  const [explorerChat, setExplorerChat] = useState<ChatMessage[]>(EXPLORER_CHAT_MESSAGES);
  const [editorChat, setEditorChat] = useState<ChatMessage[]>(EDITOR_CHAT_MESSAGES);

  // Multi-Agent processes state (derived & synced with stage telemetry)
  const [agents, setAgents] = useState<AgentProcess[]>(INITIAL_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('planning-agent');

  const handleSelectAgent = (agentId: string) => {
    setSelectedAgentId(agentId);
    if (agentId === 'research-agent') handleSelectStage('research');
    else if (agentId === 'planning-agent') handleSelectStage('planning');
    else if (agentId === 'ui-design-agent') handleSelectStage('ui-design');
    else if (agentId === 'react-agent') handleSelectStage('frontend');
  };

  // Snapshots & History
  const [snapshots, setSnapshots] = useState<SnapshotItem[]>([
    {
      id: 'snap-1',
      name: 'Initial Project Blueprint',
      timestamp: '2 hours ago',
      description: 'Initialized React + Tailwind architecture with Monaco editor engine',
      author: 'Startend AI',
    },
    {
      id: 'snap-2',
      name: 'Approved Planning Specification',
      timestamp: '30 mins ago',
      description: 'Verified requirements R-01 through R-05 and ADR records in planning.md',
      author: 'venkatachalamsubramanian23',
    },
  ]);

  // Modals state
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isVersionHistoryOpen, setIsVersionHistoryOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isBranchSwitcherOpen, setIsBranchSwitcherOpen] = useState(false);
  const [isOpenFolderModalOpen, setIsOpenFolderModalOpen] = useState(false);
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [isAiPromptModalOpen, setIsAiPromptModalOpen] = useState(false);
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);

  // Extendable sidebar widths
  const [sidebarWidth, setSidebarWidth] = useState<number>(260);
  const [copilotWidth, setCopilotWidth] = useState<number>(360);
  const isResizingSidebar = useRef(false);
  const isResizingCopilot = useRef(false);

  const handleSidebarMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isResizingSidebar.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!isResizingSidebar.current) return;
      const newWidth = Math.min(Math.max(moveEvent.clientX - 48, 180), 600);
      setSidebarWidth(newWidth);
    };

    const onMouseUp = () => {
      isResizingSidebar.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const handleCopilotMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isResizingCopilot.current = true;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!isResizingCopilot.current) return;
      const newWidth = Math.min(Math.max(window.innerWidth - moveEvent.clientX, 280), 720);
      setCopilotWidth(newWidth);
    };

    const onMouseUp = () => {
      isResizingCopilot.current = false;
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Keyboard shortcuts listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsSidebarOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key === ',') {
        e.preventDefault();
        setIsSettingsModalOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        showToast(`Saved ${selectedFile?.name || 'file'}`);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedFile]);

  // Handlers
  const handleSelectWorkspace = (ws: WorkspaceItem) => {
    setCurrentWorkspace(ws);
    setIsOriginScreen(false);
    showToast(`Loaded workspace: ${ws.name}`);
  };

  const handleSelectFile = (file: FileNode) => {
    if (file.isFolder) return;
    setSelectedFile(file);
    setIsOriginScreen(false);

    // Sync active stage if opening a spec file
    if (file.name === 'research.md') setActiveStageId('research');
    else if (file.name === 'planning.md') setActiveStageId('planning');
    else if (file.name === 'ui-design.md') setActiveStageId('ui-design');
    else if (file.name === 'frontend.md') setActiveStageId('frontend');

    if (!openFiles.some((f) => f.id === file.id)) {
      setOpenFiles((prev) => [...prev, file]);
    }
  };

  const handleSelectStage = (stageId: StageId) => {
    setActiveStageId(stageId);
    setIsOriginScreen(false);

    // Find or construct the file node for this stage
    const specFileName = `${stageId}.md`;
    const findSpecFile = (nodes: FileNode[]): FileNode | null => {
      for (const node of nodes) {
        if (node.name === specFileName) return node;
        if (node.children) {
          const found = findSpecFile(node.children);
          if (found) return found;
        }
      }
      return null;
    };

    const targetFile = findSpecFile(files);
    if (targetFile) {
      handleSelectFile(targetFile);
    }
  };

  const handleSelectFileByPath = (filePath: string) => {
    const findByPath = (nodes: FileNode[]): FileNode | null => {
      for (const node of nodes) {
        if (node.path === filePath) return node;
        if (node.children) {
          const found = findByPath(node.children);
          if (found) return found;
        }
      }
      return null;
    };

    const target = findByPath(files);
    if (target) {
      handleSelectFile(target);
    } else {
      showToast(`Navigated to ${filePath}`);
    }
  };

  const handleCloseFileTab = (fileId: string) => {
    const remaining = openFiles.filter((f) => f.id !== fileId);
    setOpenFiles(remaining);
    if (selectedFile?.id === fileId) {
      if (remaining.length > 0) {
        setSelectedFile(remaining[remaining.length - 1]);
      } else {
        setSelectedFile(null);
      }
    }
  };

  const handleCloseAllTabs = () => {
    setOpenFiles([]);
    setSelectedFile(null);
    showToast('Closed all editor tabs');
  };

  const updateFileContentRecursive = (
    nodes: FileNode[],
    targetId: string,
    newContent: string
  ): FileNode[] => {
    return nodes.map((node) => {
      if (node.id === targetId) {
        return { ...node, content: newContent };
      }
      if (node.children) {
        return {
          ...node,
          children: updateFileContentRecursive(node.children, targetId, newContent),
        };
      }
      return node;
    });
  };

  const handleCodeChange = (fileId: string, newCode: string) => {
    setFiles((prev) => updateFileContentRecursive(prev, fileId, newCode));
    if (selectedFile?.id === fileId) {
      setSelectedFile((prev) => ({ ...prev, content: newCode }));
    }
  };

  const handleApplySnippetToSelectedFile = (snippet: string) => {
    if (!selectedFile) return;
    const newContent = `${selectedFile.content || ''}\n\n// Added via Startend AI Copilot:\n${snippet}`;
    handleCodeChange(selectedFile.id, newContent);
    showToast(`Applied snippet to ${selectedFile.name}`);
  };

  const handleSendExplorerChat = (text: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: timeStr,
    };
    setExplorerChat((prev) => [...prev, userMsg]);

    const lower = text.toLowerCase();
    setTimeout(() => {
      let botText = '';
      let snippet: { language: string; code: string } | undefined = undefined;
      let actions: Array<{ label: string; actionId: string }> | undefined = undefined;

      if (lower.includes('refactor') || lower.includes('performance') || lower.includes('optimize') || lower.includes('clean')) {
        botText = `I analyzed the component structure and identified optimization opportunities:\n\n1. Wrapped expensive child renders with React.memo\n2. Replaced inline object instances with memoized hooks\n3. Enforced strict typed Props interface.\n\nHere is the refactored implementation:`;
        snippet = {
          language: 'typescript',
          code: `import React, { memo, useMemo, useCallback } from 'react';

export interface OptimizedItemProps {
  id: string;
  title: string;
  tags: string[];
  onSelect?: (id: string) => void;
}

export const OptimizedItem = memo<OptimizedItemProps>(({ id, title, tags, onSelect }) => {
  const handleClick = useCallback(() => {
    onSelect?.(id);
  }, [id, onSelect]);

  const tagBadges = useMemo(() => {
    return tags.map((t) => (
      <span key={t} className="px-2 py-0.5 text-xs bg-cyan-400/10 text-cyan-300 rounded border border-cyan-400/20">
        {t}
      </span>
    ));
  }, [tags]);

  return (
    <div onClick={handleClick} className="p-3 bg-[#121218] hover:bg-[#181822] rounded-xl border border-white/[0.08] transition-all cursor-pointer">
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <div className="flex gap-1.5 mt-2">{tagBadges}</div>
    </div>
  );
});`,
        };
        actions = [{ label: 'Apply to Current File', actionId: 'apply-code' }];
      } else if (lower.includes('test') || lower.includes('spec') || lower.includes('unit') || lower.includes('vitest')) {
        botText = `Generated a comprehensive TypeScript test suite covering positive flows, edge cases, and keyboard interaction:`;
        snippet = {
          language: 'typescript',
          code: `import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { OptimizedItem } from './OptimizedItem';

describe('OptimizedItem Component', () => {
  it('renders title and tags accurately', () => {
    render(<OptimizedItem id="test-1" title="Gallery Item" tags={['react', 'tailwind']} />);
    expect(screen.getByText('Gallery Item')).toBeInTheDocument();
    expect(screen.getByText('react')).toBeInTheDocument();
  });

  it('triggers onSelect callback when clicked', () => {
    const handleSelect = vi.fn();
    render(<OptimizedItem id="test-2" title="Clickable" tags={[]} onSelect={handleSelect} />);
    fireEvent.click(screen.getByText('Clickable'));
    expect(handleSelect).toHaveBeenCalledWith('test-2');
  });
});`,
        };
        actions = [{ label: 'Insert Test Suite', actionId: 'apply-code' }];
      } else if (lower.includes('stage') || lower.includes('plan') || lower.includes('requirement') || lower.includes('traceability') || lower.includes('adr')) {
        botText = `Inspected the active Stage Pipeline Specification (${currentStageForDocument?.name || activeStageId}):\n\n• **DAG State**: All predecessor stage artifacts are verified and immutable.\n• **Contract Verification**: Schema matches requirements R-01 through R-05 with zero missing dependencies.\n• **Status**: Ready for approval.`;
        actions = [
          { label: 'Approve Current Stage', actionId: 'approve-stage' },
          { label: 'Go to Frontend Code', actionId: 'goto-stage' },
        ];
      } else if (lower.includes('color') || lower.includes('token') || lower.includes('design') || lower.includes('contrast') || lower.includes('wcag')) {
        botText = `Audited color and typography tokens:\n\n• Primary: Cyan \`#00f2ff\` (contrast ratio 12.8:1 against \`#042f2e\`)\n• Canvas: Deep Obsidian \`#0b0b0e\` (strict neutral tint)\n• Font Families: Geist Sans (Titles/UI) and Geist Mono (Tabular/Code)\n\nAll surfaces pass WCAG AA and AAA accessibility contrast thresholds.`;
      } else {
        botText = `I have analyzed your request: "${text}".\n\nActive context is synchronized with **${
          selectedFile ? selectedFile.name : currentStageForDocument ? currentStageForDocument.name : 'Workspace'
        }**. All stage dependencies and component trees are consistent and operational.\n\nLet me know if you would like me to generate code, draft a new specification section, or audit tests.`;
      }

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        senderName: 'Startend Copilot',
        text: botText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        codeSnippet: snippet,
        actions,
      };
      setExplorerChat((prev) => [...prev, botMsg]);
    }, 450);
  };

  // Stage Sequential Pipeline Approval & Versioning Handlers
  const handleApproveStage = (stageId: StageId) => {
    const stageOrder: StageId[] = ['research', 'planning', 'ui-design', 'frontend'];
    const currentIndex = stageOrder.indexOf(stageId);
    const nextStageId = currentIndex < stageOrder.length - 1 ? stageOrder[currentIndex + 1] : null;

    setStages((prev) => {
      const updated = { ...prev };
      const current = updated[stageId];

      // Mark current stage as approved
      updated[stageId] = {
        ...current,
        approvalStatus: 'APPROVED',
        validationStatus: 'VALIDATED',
        executionStatus: 'COMPLETED',
      };

      // Unlock next stage if exists
      if (nextStageId) {
        const next = updated[nextStageId];
        updated[nextStageId] = {
          ...next,
          isLocked: false,
          executionStatus: 'COMPLETED',
          validationStatus: 'VALIDATED',
          approvalStatus: next.approvalStatus === 'APPROVED' ? 'APPROVED' : 'PENDING_REVIEW',
        };
      }

      return updated;
    });

    const currentName = stages[stageId]?.name || stageId;
    if (nextStageId) {
      const nextName = stages[nextStageId]?.name || nextStageId;
      showToast(`✓ Approved ${currentName} (v${stages[stageId]?.currentVersion}). ${nextName} is now unlocked!`);
      handleSelectStage(nextStageId);
    } else {
      showToast(`✓ Approved final ${currentName} build! Application is ready for deployment.`);
    }
  };

  const handleRequestChanges = (stageId: StageId, feedback: string) => {
    const current = stages[stageId];
    if (!current) return;

    const newVersion = current.currentVersion + 1;
    const timeStr = new Date().toLocaleTimeString();

    const snapshot: StageVersionSnapshot = {
      version: current.currentVersion,
      timestamp: timeStr,
      summary: `Previous iteration before changes: "${feedback}"`,
      deliverables: current.deliverables,
      validationReport: current.validationReport,
      approvalStatus: 'CHANGES_REQUESTED',
      comment: feedback,
    };

    setStages((prev) => {
      const current = prev[stageId];
      return {
        ...prev,
        [stageId]: {
          ...current,
          currentVersion: newVersion,
          approvalStatus: 'CHANGES_REQUESTED',
          versionHistory: [snapshot, ...current.versionHistory],
          agentTelemetry: {
            ...current.agentTelemetry,
            logs: [
              ...current.agentTelemetry.logs,
              {
                id: `log-change-${Date.now()}`,
                time: timeStr,
                tag: 'DIRECTIVE',
                content: [`Developer requested changes for v${newVersion}:`, `> ${feedback}`],
              },
            ],
          },
        },
      };
    });

    showToast(`Requested changes for ${current.name} (creating v${newVersion})`);
  };

  const handleRevalidateStage = (stageId: StageId) => {
    setStages((prev) => {
      const current = prev[stageId];
      return {
        ...prev,
        [stageId]: {
          ...current,
          validationStatus: 'VALIDATED',
          validationReport: {
            ...current.validationReport,
            overallStatus: 'VALIDATED',
            timestamp: new Date().toLocaleTimeString(),
          },
        },
      };
    });
    showToast(`Revalidated ${stages[stageId]?.name} stage suite — All checks PASSED`);
  };

  const handleRunAgentStep = (stageId: StageId) => {
    setStages((prev) => {
      const current = prev[stageId];
      return {
        ...prev,
        [stageId]: {
          ...current,
          executionStatus: 'RUNNING',
        },
      };
    });

    setTimeout(() => {
      setStages((prev) => {
        const current = prev[stageId];
        return {
          ...prev,
          [stageId]: {
            ...current,
            executionStatus: 'COMPLETED',
            validationStatus: 'VALIDATED',
          },
        };
      });
      showToast(`Agent execution step completed for ${stages[stageId]?.name}`);
    }, 800);
  };

  // File tree mutations
  const handleAddFile = (folderId?: string) => {
    const fileName = prompt('Enter new file name (e.g. Card.tsx or spec.md):');
    if (!fileName) return;

    const newFile: FileNode = {
      id: `file-${Date.now()}`,
      name: fileName,
      path: folderId ? `src/${fileName}` : fileName,
      isFolder: false,
      language: fileName.endsWith('.css') ? 'css' : fileName.endsWith('.json') ? 'json' : fileName.endsWith('.md') ? 'markdown' : 'typescript',
      content: fileName.endsWith('.md') ? `# ${fileName}\n\nDocument specification.` : `// ${fileName}\nimport React from 'react';\n\nexport const ${fileName.replace(/\.[^/.]+$/, '')} = () => {\n  return <div>Component</div>;\n};`,
    };

    setFiles((prev) => [newFile, ...prev]);
    setSelectedFile(newFile);
    setOpenFiles((prev) => [...prev, newFile]);
    showToast(`Created file: ${fileName}`);
  };

  const handleAddFolder = () => {
    const folderName = prompt('Enter folder name:');
    if (!folderName) return;

    const newFolder: FileNode = {
      id: `folder-${Date.now()}`,
      name: folderName,
      path: folderName,
      isFolder: true,
      isOpen: true,
      children: [],
    };

    setFiles((prev) => [...prev, newFolder]);
    showToast(`Created folder: ${folderName}`);
  };

  const handleDeleteFile = (fileId: string) => {
    const deleteRecursive = (nodes: FileNode[]): FileNode[] => {
      return nodes
        .filter((n) => n.id !== fileId)
        .map((n) => (n.children ? { ...n, children: deleteRecursive(n.children) } : n));
    };
    setFiles((prev) => deleteRecursive(prev));
    handleCloseFileTab(fileId);
    showToast(`Deleted item`);
  };

  const handleRenameFile = (fileId: string, newName: string) => {
    const renameRecursive = (nodes: FileNode[]): FileNode[] => {
      return nodes.map((n) => {
        if (n.id === fileId) {
          const parts = n.path.split('/');
          parts[parts.length - 1] = newName;
          return { ...n, name: newName, path: parts.join('/') };
        }
        if (n.children) {
          return { ...n, children: renameRecursive(n.children) };
        }
        return n;
      });
    };

    setFiles((prev) => renameRecursive(prev));
    if (selectedFile?.id === fileId) {
      setSelectedFile((prev) => ({ ...prev, name: newName }));
    }
    showToast(`Renamed to ${newName}`);
  };

  const handleCreateNewProject = (name: string, template: string) => {
    const newWs: WorkspaceItem = {
      id: `ws-${Date.now()}`,
      name,
      path: `~/projects/frontend/${name}`,
      timeAgo: 'Just now',
      colorType: 'cyan',
      description: `Project initialized with ${template}`,
    };
    setWorkspaces((prev) => [newWs, ...prev]);
    setCurrentWorkspace(newWs);
    setIsOriginScreen(false);
    handleSelectStage('research');
    showToast(`Initialized new project: ${name}`);
  };

  const handleLaunchAgentPipeline = (prompt: string) => {
    setIsOriginScreen(false);
    handleSelectStage('research');

    const timeStr = new Date().toLocaleTimeString();
    setStages((prev) => ({
      ...prev,
      research: {
        ...prev.research,
        inputContext: `Project Prompt: "${prompt}"`,
        agentTelemetry: {
          ...prev.research.agentTelemetry,
          logs: [
            ...prev.research.agentTelemetry.logs,
            {
              id: `log-${Date.now()}`,
              time: timeStr,
              tag: 'INIT',
              content: `Received user prompt: "${prompt}". Beginning technical specification extraction.`,
            },
          ],
        },
      },
    }));

    showToast('Dispatched sequential stage pipeline');
  };

  const handleFormatCurrentCode = () => {
    if (selectedFile?.content) {
      const cleaned = selectedFile.content
        .split('\n')
        .map((line) => line.trimEnd())
        .join('\n');
      handleCodeChange(selectedFile.id, cleaned);
      showToast(`Formatted ${selectedFile.name} with Prettier`);
    }
  };

  const handleNavChange = (nav: ActivityNav) => {
    setActiveNav(nav);
    setIsSidebarOpen(true);
  };

  const handleWelcomePromptSubmit = (promptText: string) => {
    setIsOriginScreen(false);
    handleSelectStage('planning');
    setIsCopilotOpen(true);

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: promptText,
      timestamp: 'Just now',
    };
    const agentResponse: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'assistant',
      senderName: 'Startend Copilot',
      text: `Initialized project for goal: "${promptText}". Generated planning.md with requirement tracing and verified all component constraints.`,
      timestamp: 'Just now',
    };
    setExplorerChat((prev) => [...prev, userMsg, agentResponse]);
    showToast(`Project initialized: "${promptText.slice(0, 32)}..."`);
  };

  const handleWelcomeSelectProject = (projectName: string, projectPath: string) => {
    setIsOriginScreen(false);
    const existing = workspaces.find((w) => w.name === projectName);
    if (existing) {
      setCurrentWorkspace(existing);
    } else {
      const newWs: WorkspaceItem = {
        id: `ws-${Date.now()}`,
        name: projectName,
        path: projectPath,
        timeAgo: 'Just now',
        colorType: projectName.includes('zen') ? 'cyan' : 'neutral',
        description: 'Loaded project workspace',
      };
      setWorkspaces((prev) => [newWs, ...prev]);
      setCurrentWorkspace(newWs);
    }
    handleSelectStage('planning');
    showToast(`Loaded workspace: ${projectName}`);
  };

  const handleWelcomeImportGithub = () => {
    setIsOriginScreen(false);
    setIsOpenFolderModalOpen(true);
    showToast('Importing from GitHub repository...');
  };

  // Determine if active file is a Stage Markdown Document
  const isStageSpecDocument =
    selectedFile?.path?.startsWith('specs/') ||
    selectedFile?.name === 'research.md' ||
    selectedFile?.name === 'planning.md' ||
    selectedFile?.name === 'ui-design.md' ||
    selectedFile?.name === 'frontend.md';

  const currentStageForDocument =
    selectedFile?.name === 'research.md'
      ? stages.research
      : selectedFile?.name === 'planning.md'
      ? stages.planning
      : selectedFile?.name === 'ui-design.md'
      ? stages['ui-design']
      : selectedFile?.name === 'frontend.md'
      ? stages.frontend
      : stages[activeStageId] || stages.planning;

  const currentStageIdForDocument: StageId =
    selectedFile?.name === 'research.md'
      ? 'research'
      : selectedFile?.name === 'planning.md'
      ? 'planning'
      : selectedFile?.name === 'ui-design.md'
      ? 'ui-design'
      : selectedFile?.name === 'frontend.md'
      ? 'frontend'
      : activeStageId;

  if (isOriginScreen) {
    return (
      <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#0d0e12] text-[#e5e1e4] font-sans select-none relative">
        <WelcomeOriginView
          recentProjects={(workspaces || []).map((w) => ({
            id: w.id,
            name: w.name,
            path: w.path,
            iconColor: w.colorType,
          }))}
          onSubmitPrompt={handleWelcomePromptSubmit}
          onSelectProject={handleWelcomeSelectProject}
          onImportGithub={handleWelcomeImportGithub}
        />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-[#181822] border border-white/[0.15] text-zinc-200 text-xs font-mono rounded-xl shadow-2xl flex items-center gap-2 animate-fade-in pointer-events-none">
            <CheckCircle2 size={15} className="text-[#00f2ff]" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Modals & Dialogs available from welcome screen */}
        <OpenFolderModal
          isOpen={isOpenFolderModalOpen}
          onClose={() => setIsOpenFolderModalOpen(false)}
          onSelectPath={(folderName, fullPath) => {
            handleWelcomeSelectProject(folderName, fullPath);
          }}
        />
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#131315] text-[#e5e1e4] font-sans select-none relative">
      {/* 1. Top Bar: Clean, authentic IDE Header */}
      <TopBar
        projectName={currentWorkspace?.name || 'zen-gallery-app'}
        activeDocumentPath={selectedFile?.path}
        onReturnToOrigin={() => setIsOriginScreen(true)}
        onToggleCopilot={() => {
          setIsCopilotOpen((prev) => !prev);
        }}
        isCopilotOpen={isCopilotOpen}
        onOpenVersionHistory={() => setIsVersionHistoryOpen(true)}
      />

      {/* 2. Middle Body with Left SideNav + Active Sidebar + Main View + Persistent Copilot */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Activity Rail */}
        <SideNav
          activeNav={activeNav}
          onNavChange={handleNavChange}
          agentCount={4}
          onOpenSettings={() => setIsSettingsModalOpen(true)}
          onOpenAccount={() => setIsAccountModalOpen(true)}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />

        {/* Dynamic Dedicated Extendable Sidebar */}
        {isSidebarOpen && (
          <div
            style={{ width: `${sidebarWidth}px` }}
            className="h-full flex-shrink-0 flex relative group z-10"
          >
            <div className="flex-1 h-full overflow-hidden">
              {activeNav === 'files' && (
                <ExplorerSidebar
                  files={files}
                  selectedFile={selectedFile}
                  projectName={currentWorkspace?.name || 'zen-gallery-app'}
                  onSelectFile={handleSelectFile}
                  onAddFile={handleAddFile}
                  onAddFolder={handleAddFolder}
                  onDeleteFile={handleDeleteFile}
                  onRenameFile={handleRenameFile}
                  onClose={() => setIsSidebarOpen(false)}
                />
              )}

              {activeNav === 'search' && (
                <SearchSidebar
                  files={files}
                  onSelectFile={(file) => {
                    handleSelectFile(file);
                  }}
                  onClose={() => setIsSidebarOpen(false)}
                />
              )}

              {activeNav === 'plan' && (
                <PlanSidebar
                  stages={stages}
                  activeStageId={activeStageId}
                  onSelectStage={(id) => handleSelectStage(id)}
                  onClose={() => setIsSidebarOpen(false)}
                />
              )}

              {activeNav === 'agents' && (
                <AgentsSidebar
                  agents={agents}
                  selectedAgentId={selectedAgentId}
                  onSelectAgent={handleSelectAgent}
                  onOpenResearchView={() => {
                    handleSelectStage('research');
                  }}
                  onClose={() => setIsSidebarOpen(false)}
                />
              )}
            </div>

            {/* Resizable Left Sidebar Right Drag Handle */}
            <div
              onMouseDown={handleSidebarMouseDown}
              className="absolute top-0 right-0 w-1.5 h-full cursor-col-resize hover:bg-[#00f2ff] opacity-0 hover:opacity-100 group-hover:opacity-40 transition-all z-20"
              title="Drag to resize sidebar width"
            />
          </div>
        )}

        {/* Main Workspace View Container & Global AI Copilot */}
        <div className="flex-1 flex overflow-hidden relative min-w-0 bg-[#0b0b0e]">
          {/* Main Document / Code Surface */}
          <div className="flex-1 flex flex-col overflow-hidden relative min-w-0 bg-[#0b0b0e]">
            {isStageSpecDocument && currentStageForDocument ? (
              /* Structured Stage Markdown Specification Document */
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Document Editor Tabs Bar */}
                <div className="h-8 border-b border-white/[0.08] bg-[#101015] flex items-center justify-between px-1 overflow-x-auto select-none shrink-0 font-sans">
                  <div className="flex items-center h-full overflow-x-auto min-w-0">
                    {openFiles.map((f) => {
                      const isTabActive = selectedFile?.id === f.id;
                      return (
                        <div
                          key={f.id}
                          onClick={() => handleSelectFile(f)}
                          className={`h-full flex items-center gap-2 px-3 text-[13px] font-sans border-r border-white/[0.06] cursor-pointer transition-colors shrink-0 group ${
                            isTabActive
                              ? 'bg-[#0b0b0e] text-zinc-100 font-semibold border-b border-b-cyan-400'
                              : 'bg-[#121217] text-zinc-400 font-medium hover:text-zinc-200 hover:bg-[#16161d]'
                          }`}
                        >
                          <FileIcon fileName={f.name} size={14} />
                          <span className="truncate max-w-[140px]">
                            {f.name}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleCloseFileTab(f.id);
                            }}
                            className="opacity-0 group-hover:opacity-100 hover:text-rose-400 hover:bg-white/[0.1] rounded p-0.5 ml-0.5 transition-all cursor-pointer text-zinc-400"
                            title="Close Tab"
                          >
                            ✕
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Render Document */}
                <StageMarkdownDocument
                  stage={currentStageForDocument}
                  stageId={currentStageIdForDocument}
                  allStages={stages}
                  onSelectStage={handleSelectStage}
                  onApproveStage={handleApproveStage}
                  onRequestChanges={handleRequestChanges}
                  onRevalidateStage={handleRevalidateStage}
                  onRunAgentStep={handleRunAgentStep}
                  onSelectFileInEditor={handleSelectFileByPath}
                  onOpenDeploy={() => setIsDeployModalOpen(true)}
                />
              </div>
            ) : (
              /* Monaco Code Editor Buffer */
              <ExplorerCodeView
                selectedFile={selectedFile}
                openFiles={openFiles}
                projectName={currentWorkspace?.name || 'zen-gallery-app'}
                onSelectFile={handleSelectFile}
                onCloseFileTab={handleCloseFileTab}
                onCloseAllTabs={handleCloseAllTabs}
                onCodeChange={handleCodeChange}
                isMinimapEnabled={isMinimapEnabled}
                isWordWrapEnabled={isWordWrapEnabled}
                fontSize={fontSize}
              />
            )}
          </div>

          {/* Startend AI Copilot Workspace Sidebar Panel */}
          <AICopilotSidebar
            isOpen={isCopilotOpen}
            onClose={() => setIsCopilotOpen(false)}
            messages={explorerChat}
            onSendMessage={handleSendExplorerChat}
            onApplySnippet={handleApplySnippetToSelectedFile}
            activeStage={isStageSpecDocument ? currentStageForDocument : null}
            activeStageId={currentStageIdForDocument || activeStageId}
            selectedFile={!isStageSpecDocument ? selectedFile : null}
            projectName={currentWorkspace?.name || 'zen-gallery-app'}
            onSelectStage={handleSelectStage}
            onApproveStage={handleApproveStage}
            width={copilotWidth}
            onResizeStart={handleCopilotMouseDown}
          />
        </div>
      </div>

      {/* 3. Bottom Status Bar */}
      <StatusBar
        currentPath={selectedFile?.path}
        branchName={gitBranch}
        onOpenBranchSwitcher={() => setIsBranchSwitcherOpen(true)}
        onFormatCode={handleFormatCurrentCode}
        onOpenProblems={() => {
          handleSelectStage('research');
        }}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-[#181822] border border-cyan-400/40 text-cyan-300 text-xs font-mono rounded-xl shadow-2xl flex items-center gap-2 animate-fade-in pointer-events-none">
          <CheckCircle2 size={15} className="text-[#00f2ff]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modals & Dialogs */}
      <DeployModal
        isOpen={isDeployModalOpen}
        onClose={() => setIsDeployModalOpen(false)}
      />

      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onCreateProject={handleCreateNewProject}
      />

      <AiAgentPromptModal
        isOpen={isAiPromptModalOpen}
        onClose={() => setIsAiPromptModalOpen(false)}
        onLaunchAgentPipeline={handleLaunchAgentPipeline}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />

      <VersionHistoryModal
        isOpen={isVersionHistoryOpen}
        onClose={() => setIsVersionHistoryOpen(false)}
        snapshots={snapshots}
        onRestoreSnapshot={(s) => {
          showToast(`Restored snapshot: ${s.name}`);
        }}
        onTakeSnapshot={(name) => {
          const snapName = name || `Checkpoint @ ${new Date().toLocaleTimeString()}`;
          const newSnap: SnapshotItem = {
            id: `snap-${Date.now()}`,
            name: snapName,
            timestamp: 'Just now',
            description: `Snapshot of ${currentWorkspace.name} on branch ${gitBranch}`,
            author: 'User',
          };
          setSnapshots((prev) => [newSnap, ...prev]);
          showToast(`Created snapshot: ${snapName}`);
        }}
      />

      <AccountModal
        isOpen={isAccountModalOpen}
        onClose={() => setIsAccountModalOpen(false)}
        userEmail="venkatachalamsubramanian23@gmail.com"
      />

      <BranchSwitcherModal
        isOpen={isBranchSwitcherOpen}
        onClose={() => setIsBranchSwitcherOpen(false)}
        currentBranch={gitBranch}
        onSelectBranch={(b) => {
          setGitBranch(b);
          showToast(`Switched to branch: ${b}`);
        }}
      />

      <OpenFolderModal
        isOpen={isOpenFolderModalOpen}
        onClose={() => setIsOpenFolderModalOpen(false)}
        onSelectPath={(folderName, fullPath) => {
          const ws: WorkspaceItem = {
            id: `ws-${Date.now()}`,
            name: folderName,
            path: fullPath,
            timeAgo: 'Just now',
            colorType: 'neutral',
            description: 'Loaded local workspace directory',
          };
          setWorkspaces((prev) => [ws, ...prev]);
          setCurrentWorkspace(ws);
          setIsOriginScreen(false);
          showToast(`Opened folder: ${folderName}`);
        }}
      />
    </div>
  );
}
