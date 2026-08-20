/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavigationTab, ActivityNav, WorkspaceItem, FileNode, ChatMessage, AgentProcess } from './types';
import {
  INITIAL_WORKSPACES,
  INITIAL_FILES,
  INITIAL_AGENTS,
  EXPLORER_CHAT_MESSAGES,
  EDITOR_CHAT_MESSAGES,
} from './data/mockData';
import { Code2, Home, CheckCircle2 } from 'lucide-react';
import { TopBar } from './components/layout/TopBar';
import { SideNav } from './components/layout/SideNav';
import { StatusBar } from './components/layout/StatusBar';
import { WelcomeOriginView } from './components/views/WelcomeOriginView';
import { ExplorerCodeView } from './components/views/ExplorerCodeView';
import { EditorSplitView } from './components/views/EditorSplitView';
import { ResearchLogsView } from './components/views/ResearchLogsView';
import { OutputRuntimeView } from './components/views/OutputRuntimeView';
import { ExplorerSidebar } from './components/sidebars/ExplorerSidebar';
import { SearchSidebar } from './components/sidebars/SearchSidebar';
import { PlanSidebar } from './components/sidebars/PlanSidebar';
import { AgentsSidebar } from './components/sidebars/AgentsSidebar';
import { DesignSidebar } from './components/sidebars/DesignSidebar';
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
  const [currentTab, setCurrentTab] = useState<NavigationTab>('explorer');
  const [activeNav, setActiveNav] = useState<ActivityNav>('files');
  const [isOriginScreen, setIsOriginScreen] = useState<boolean>(true);

  // IDE Layout state
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [isMinimapEnabled, setIsMinimapEnabled] = useState<boolean>(false);
  const [isWordWrapEnabled, setIsWordWrapEnabled] = useState<boolean>(true);
  const [fontSize, setFontSize] = useState<string>('13px');
  const [gitBranch, setGitBranch] = useState<string>('main');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Workspace & Files state
  const [workspaces, setWorkspaces] = useState<WorkspaceItem[]>(INITIAL_WORKSPACES);
  const [currentWorkspace, setCurrentWorkspace] = useState<WorkspaceItem>(INITIAL_WORKSPACES[0]);
  const [files, setFiles] = useState<FileNode[]>(INITIAL_FILES);

  // Default selected file: App.tsx
  const appTsxFile =
    files[0]?.children?.[0]?.children?.[0] ||
    files[0]?.children?.[1] ||
    files[0];
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(appTsxFile);
  const [openFiles, setOpenFiles] = useState<FileNode[]>([appTsxFile]);

  // Chat messages state
  const [explorerChat, setExplorerChat] = useState<ChatMessage[]>(EXPLORER_CHAT_MESSAGES);
  const [editorChat, setEditorChat] = useState<ChatMessage[]>(EDITOR_CHAT_MESSAGES);

  // Multi-Agent processes state
  const [agents, setAgents] = useState<AgentProcess[]>(INITIAL_AGENTS);
  const [selectedAgentId, setSelectedAgentId] = useState<string>('research-agent');

  const handleSelectAgent = (agentId: string) => {
    setSelectedAgentId(agentId);
    setCurrentTab('research');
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
      name: 'Added Routing & AST Sync',
      timestamp: '30 mins ago',
      description: 'Connected UI Design Agent with Live React parser and WebSocket pipe',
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
    setCurrentTab('explorer');
    showToast(`Loaded workspace: ${ws.name}`);
  };

  const handleSelectFile = (file: FileNode) => {
    if (file.isFolder) return;
    setSelectedFile(file);
    setIsOriginScreen(false);
    setCurrentTab('explorer');
    if (!openFiles.some((f) => f.id === file.id)) {
      setOpenFiles((prev) => [...prev, file]);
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
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now',
    };
    setExplorerChat((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const aiReply: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'assistant',
        senderName: 'STARTEND',
        text: `I've analyzed your request: "${text}". I have adjusted the component structure and verified the types.`,
        codeSnippet: {
          language: 'tsx',
          code: `// Generated recommendation for ${selectedFile?.name || 'Component'}\nexport const FeatureExtension = () => {\n  return (\n    <div className="p-4 border border-[#3a494b] rounded bg-[#1f1f21]">\n      <span className="text-[#00dbe7] font-medium">Active Agent Feature</span>\n    </div>\n  );\n};`,
        },
        actions: [
          { label: `Apply to ${selectedFile?.name || 'file'}`, actionId: 'apply_route', variant: 'primary' },
        ],
        timestamp: 'Just now',
      };
      setExplorerChat((prev) => [...prev, aiReply]);
    }, 700);
  };

  const handleSendEditorChat = (text: string) => {
    const userMsg: ChatMessage = {
      id: `ed-msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now',
    };
    setEditorChat((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const aiReply: ChatMessage = {
        id: `ed-reply-${Date.now()}`,
        sender: 'assistant',
        senderName: 'Startend AI',
        text: `Updated layout AST based on your directive: "${text}". Bi-directional synchronizer updated the React code buffer.`,
        syncedBadge: true,
        timestamp: 'Just now',
      };
      setEditorChat((prev) => [...prev, aiReply]);
    }, 600);
  };

  const handleAddFile = (parentPath: string, fileName: string) => {
    const targetParent = parentPath || 'src';
    const newPath = targetParent === 'root' ? fileName : `${targetParent}/${fileName}`;
    const newFile: FileNode = {
      id: `file-${Date.now()}`,
      name: fileName,
      path: newPath,
      isFolder: false,
      language: fileName.endsWith('.css')
        ? 'css'
        : fileName.endsWith('.json')
        ? 'json'
        : 'typescript',
      content: `// ${fileName}\nimport React from 'react';\n\nexport const ${fileName.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9]/g, '') || 'Component'} = () => {\n  return <div>${fileName}</div>;\n};\n`,
    };

    const addRecursive = (nodes: FileNode[]): FileNode[] => {
      return nodes.map((node) => {
        if (node.path === targetParent && node.isFolder) {
          return {
            ...node,
            isOpen: true,
            children: [...(node.children || []), newFile],
          };
        }
        if (node.children) {
          return { ...node, children: addRecursive(node.children) };
        }
        return node;
      });
    };

    setFiles((prev) => {
      if (targetParent === 'root') {
        return [...prev, newFile];
      }
      return addRecursive(prev);
    });
    setSelectedFile(newFile);
    setOpenFiles((prev) => (prev.some((f) => f.path === newFile.path) ? prev : [...prev, newFile]));
    showToast(`Created file ${fileName}`);
  };

  const handleAddFolder = (parentPath: string, folderName: string) => {
    const targetParent = parentPath || 'src';
    const newPath = targetParent === 'root' ? folderName : `${targetParent}/${folderName}`;
    const newFolder: FileNode = {
      id: `folder-${Date.now()}`,
      name: folderName,
      path: newPath,
      isFolder: true,
      isOpen: true,
      children: [],
    };

    const addFolderRecursive = (nodes: FileNode[]): FileNode[] => {
      return nodes.map((node) => {
        if (node.path === targetParent && node.isFolder) {
          return {
            ...node,
            isOpen: true,
            children: [...(node.children || []), newFolder],
          };
        }
        if (node.children) {
          return { ...node, children: addFolderRecursive(node.children) };
        }
        return node;
      });
    };

    setFiles((prev) => {
      if (targetParent === 'root') {
        return [...prev, newFolder];
      }
      return addFolderRecursive(prev);
    });
    showToast(`Created folder ${folderName}`);
  };

  const handleDeleteFile = (fileId: string) => {
    const deleteRecursive = (nodes: FileNode[]): FileNode[] => {
      return nodes
        .filter((n) => n.id !== fileId)
        .map((n) => ({
          ...n,
          children: n.children ? deleteRecursive(n.children) : undefined,
        }));
    };

    setFiles((prev) => {
      const updated = deleteRecursive(prev);
      if (selectedFile?.id === fileId) {
        const firstFile = updated[0]?.children?.[0] || updated[0];
        if (firstFile) setSelectedFile(firstFile);
      }
      return updated;
    });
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
    setCurrentTab('explorer');
    showToast(`Initialized new project: ${name}`);
  };

  const handleLaunchAgentPipeline = (prompt: string) => {
    setCurrentTab('research');
    setIsOriginScreen(false);

    const timeStr = new Date().toTimeString().split(' ')[0];
    setAgents((prev) =>
      prev.map((agent) => {
        if (agent.id === 'planning-agent') {
          return {
            ...agent,
            logs: [
              ...agent.logs,
              {
                id: `prompt-log-${Date.now()}`,
                time: timeStr,
                tag: 'UPDATE',
                content: [
                  'Orchestrating 4-Agent Pipeline from Prompt:',
                  `> "${prompt}"`,
                  '> Generating UI tokens and layout graph...',
                ],
              },
            ],
          };
        }
        return agent;
      })
    );
    showToast('Autonomous agent pipeline dispatched');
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
    setCurrentTab('explorer');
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
      text: `Initialized project for goal: "${promptText}". Indexing component AST tree and preparing multi-agent synthesis plan.`,
      timestamp: 'Just now',
    };
    setExplorerChat((prev) => [...prev, userMsg, agentResponse]);
    showToast(`Project initialized: "${promptText.slice(0, 32)}..."`);
  };

  const handleWelcomeSelectProject = (projectName: string, projectPath: string) => {
    setIsOriginScreen(false);
    setCurrentTab('explorer');
    const existing = workspaces.find((w) => w.name === projectName);
    if (existing) {
      setCurrentWorkspace(existing);
    } else {
      const newWs: WorkspaceItem = {
        id: `ws-${Date.now()}`,
        name: projectName,
        path: projectPath,
        timeAgo: 'Just now',
        colorType: projectName.includes('zen') ? 'cyan' : 'purple',
        description: 'Loaded project workspace',
      };
      setWorkspaces((prev) => [newWs, ...prev]);
      setCurrentWorkspace(newWs);
    }
    showToast(`Loaded workspace: ${projectName}`);
  };

  const handleWelcomeImportGithub = () => {
    setIsOriginScreen(false);
    setIsOpenFolderModalOpen(true);
    showToast('Importing from GitHub repository...');
  };

  if (isOriginScreen) {
    return (
      <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#0d0e12] text-[#e5e1e4] font-['Inter',sans-serif] select-none relative">
        <WelcomeOriginView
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

        {/* Modals & Dialogs available from welcome screen if invoked */}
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
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#131315] text-[#e5e1e4] font-['Inter',sans-serif] select-none relative">
      {/* 1. Top Navigation Bar: Logo on left and AI Copilot button on right */}
      <TopBar
        onReturnToOrigin={() => setIsOriginScreen(true)}
        onToggleCopilot={() => {
          setIsCopilotOpen((prev) => !prev);
        }}
        isCopilotOpen={isCopilotOpen}
      />

      {/* 2. Middle Body with Left SideNav + Active Sidebar + Main View */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Activity Bar */}
        <SideNav
          activeNav={activeNav}
          onNavChange={handleNavChange}
          agentCount={4}
          onOpenSettings={() => setIsSettingsModalOpen(true)}
          onOpenAccount={() => setIsAccountModalOpen(true)}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />

        {/* Dynamic Dedicated Sidebar: ONLY the selected activity sidebar appears */}
        {isSidebarOpen && activeNav === 'files' && (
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

        {isSidebarOpen && activeNav === 'search' && (
          <SearchSidebar
            files={files}
            onSelectFile={(file) => {
              handleSelectFile(file);
            }}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        {isSidebarOpen && activeNav === 'plan' && (
          <PlanSidebar
            onClose={() => setIsSidebarOpen(false)}
            onOpenResearchView={() => {
              setCurrentTab('research');
            }}
          />
        )}

        {isSidebarOpen && activeNav === 'agents' && (
          <AgentsSidebar
            agents={agents}
            selectedAgentId={selectedAgentId}
            onSelectAgent={handleSelectAgent}
            onOpenResearchView={() => {
              setCurrentTab('research');
            }}
            onClose={() => setIsSidebarOpen(false)}
          />
        )}

        {/* View Switcher Main Container */}
        <div className="flex-1 flex flex-col overflow-hidden relative min-w-0">
          {/* Explorer Tab */}
          {currentTab === 'explorer' && (
            <ExplorerCodeView
              selectedFile={selectedFile}
              openFiles={openFiles}
              projectName={currentWorkspace?.name || 'zen-gallery-app'}
              onSelectFile={handleSelectFile}
              onCloseFileTab={handleCloseFileTab}
              onCloseAllTabs={handleCloseAllTabs}
              onCodeChange={handleCodeChange}
              chatMessages={explorerChat}
              onSendMessage={handleSendExplorerChat}
              onApplySnippet={handleApplySnippetToSelectedFile}
              isCopilotOpen={isCopilotOpen}
              onToggleCopilot={() => setIsCopilotOpen((prev) => !prev)}
              isMinimapEnabled={isMinimapEnabled}
              isWordWrapEnabled={isWordWrapEnabled}
              fontSize={fontSize}
            />
          )}

          {/* Editor Tab: Split UI Design Agent & React Agent Monaco View */}
          {currentTab === 'editor' && (
            <EditorSplitView
              chatMessages={editorChat}
              onSendMessage={handleSendEditorChat}
              isCopilotOpen={isCopilotOpen}
              onToggleCopilot={() => setIsCopilotOpen((prev) => !prev)}
              isMinimapEnabled={isMinimapEnabled}
              isWordWrapEnabled={isWordWrapEnabled}
              fontSize={fontSize}
              onSwitchToExplorer={() => {
                setCurrentTab('explorer');
              }}
            />
          )}

          {/* Research Tab: Process Explorer & Agent Activity Logs */}
          {currentTab === 'research' && (
            <ResearchLogsView
              agents={agents}
              selectedAgentId={selectedAgentId}
              onSelectAgent={(id) => setSelectedAgentId(id)}
              onTriggerAgentStep={() => {}}
              onInjectConstraint={(text) => {
                const timeStr = new Date().toTimeString().split(' ')[0];
                setAgents((prev) =>
                  prev.map((agent) => {
                    if (agent.id === selectedAgentId || agent.id === 'planning-agent') {
                      return {
                        ...agent,
                        logs: [
                          ...agent.logs,
                          {
                            id: `up-${Date.now()}`,
                            time: timeStr,
                            tag: 'DIRECTIVE',
                            content: [
                              'User directive injected:',
                              `> ${text}`,
                            ],
                          },
                        ],
                      };
                    }
                    return agent;
                  })
                );
                showToast(`Directive dispatched to ${selectedAgentId}`);
              }}
            />
          )}

          {/* Output Tab: Live App Preview & Interactive Terminal Console */}
          {currentTab === 'output' && (
            <OutputRuntimeView
              onOpenDeployModal={() => setIsDeployModalOpen(true)}
            />
          )}
        </div>
      </div>

      {/* 3. Bottom Status Bar */}
      <StatusBar
        currentPath={currentTab === 'explorer' && !isOriginScreen ? selectedFile?.path : undefined}
        onOpenTerminal={() => {
          setCurrentTab('output');
          setIsOriginScreen(false);
        }}
        branchName={gitBranch}
        onOpenBranchSwitcher={() => setIsBranchSwitcherOpen(true)}
        onFormatCode={handleFormatCurrentCode}
        onOpenProblems={() => {
          setCurrentTab('output');
          setIsOriginScreen(false);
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
            colorType: 'purple',
            description: 'Loaded local workspace directory',
          };
          setWorkspaces((prev) => [ws, ...prev]);
          setCurrentWorkspace(ws);
          setIsOriginScreen(false);
          setCurrentTab('explorer');
          showToast(`Opened folder: ${folderName}`);
        }}
      />
    </div>
  );
}
