import React, { useState, useEffect, useRef } from 'react';
import { FileNode } from '../../types';
import { FileIcon, FolderIcon } from '../common/FileTreeIcons';
import {
  ChevronRight,
  ChevronDown,
  FilePlus,
  FolderPlus,
  X,
  Edit2,
  Trash2,
  Copy,
  ExternalLink,
  Folder,
} from 'lucide-react';

interface ContextMenuState {
  x: number;
  y: number;
  node: FileNode | null;
}

interface ExplorerSidebarProps {
  files: FileNode[];
  selectedFile: FileNode | null;
  projectName?: string;
  onSelectFile: (file: FileNode) => void;
  onAddFile: (parentPath: string, fileName: string) => void;
  onAddFolder?: (parentPath: string, folderName: string) => void;
  onDeleteFile?: (fileId: string) => void;
  onRenameFile?: (fileId: string, newName: string) => void;
  onClose: () => void;
}

export const ExplorerSidebar: React.FC<ExplorerSidebarProps> = ({
  files,
  selectedFile,
  projectName = 'zen-gallery-app',
  onSelectFile,
  onAddFile,
  onAddFolder,
  onDeleteFile,
  onRenameFile,
  onClose,
}) => {
  const [selectedPath, setSelectedPath] = useState<string>('src');
  const [creatingType, setCreatingType] = useState<'file' | 'folder' | null>(null);
  const [creatingInFolder, setCreatingInFolder] = useState<string>('src');
  const [creatingName, setCreatingName] = useState<string>('');

  const [fileRenameId, setFileRenameId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    src: true,
    'src/components': true,
  });

  const sidebarRef = useRef<HTMLDivElement>(null);
  const contextMenuRef = useRef<HTMLDivElement>(null);
  const createInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (contextMenuRef.current && !contextMenuRef.current.contains(e.target as Node)) {
        setContextMenu(null);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContextMenu(null);
        setFileRenameId(null);
        setCreatingType(null);
        setCreatingName('');
      }

      const targetTag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      const isTyping = targetTag === 'input' || targetTag === 'textarea';

      if (!isTyping && selectedFile) {
        if (e.key === 'F2') {
          e.preventDefault();
          setFileRenameId(selectedFile.id);
          setRenameValue(selectedFile.name);
        } else if (e.key === 'Delete' || e.key === 'Backspace') {
          e.preventDefault();
          if (onDeleteFile) {
            onDeleteFile(selectedFile.id);
          }
        }
      }
    };

    window.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedFile, onDeleteFile]);

  // Focus input on creating file/folder
  useEffect(() => {
    if (creatingType && createInputRef.current) {
      createInputRef.current.focus();
    }
  }, [creatingType, creatingInFolder]);

  const toggleFolder = (folderPath: string) => {
    setSelectedPath(folderPath);
    setExpandedFolders((prev) => ({
      ...prev,
      [folderPath]: !prev[folderPath],
    }));
  };

  const getParentPath = (path: string): string => {
    const parts = path.split('/');
    if (parts.length > 1) {
      parts.pop();
      return parts.join('/');
    }
    return 'src';
  };

  const startCreate = (type: 'file' | 'folder', targetFolder?: string) => {
    let folder = targetFolder;
    if (!folder) {
      folder = selectedPath || (selectedFile ? getParentPath(selectedFile.path) : 'src');
    }
    setExpandedFolders((prev) => ({
      ...prev,
      [folder!]: true,
    }));
    setCreatingInFolder(folder);
    setCreatingType(type);
    setCreatingName('');
    setContextMenu(null);
  };

  const commitCreate = () => {
    const trimmed = creatingName.trim();
    if (trimmed) {
      if (creatingType === 'file') {
        onAddFile(creatingInFolder, trimmed);
      } else if (creatingType === 'folder' && onAddFolder) {
        onAddFolder(creatingInFolder, trimmed);
      }
    }
    setCreatingType(null);
    setCreatingName('');
  };

  const handleContextMenu = (e: React.MouseEvent, node: FileNode) => {
    e.preventDefault();
    e.stopPropagation();
    if (node.isFolder) {
      setSelectedPath(node.path);
    } else {
      setSelectedPath(getParentPath(node.path));
      onSelectFile(node);
    }
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      node,
    });
  };

  const handleEmptyAreaContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      x: e.clientX,
      y: e.clientY,
      node: null,
    });
  };

  const handleStartRename = (node: FileNode) => {
    setFileRenameId(node.id);
    setRenameValue(node.name);
    setContextMenu(null);
  };

  const handleDelete = (node: FileNode) => {
    if (onDeleteFile) {
      onDeleteFile(node.id);
    }
    setContextMenu(null);
  };

  const handleCopyPath = (node: FileNode) => {
    navigator.clipboard.writeText(node.path);
    setContextMenu(null);
  };

  const handleCopyRelativePath = (node: FileNode) => {
    const rel = node.path.startsWith('src/') ? node.path.replace('src/', '@/') : node.path;
    navigator.clipboard.writeText(rel);
    setContextMenu(null);
  };

  // Helper to render the inline VS-Code-like creation input
  const renderInlineCreateInput = (depth: number) => {
    return (
      <div
        className="flex items-center h-[26px] px-2 bg-[#161722] border border-cyan-400/50 rounded-md my-[2px] shadow-sm"
        style={{ paddingLeft: `${depth * 14 + 16}px` }}
      >
        <div className="flex items-center gap-1.5 min-w-0 w-full">
          {creatingType === 'folder' ? (
            <FolderIcon isOpen={false} size={14} />
          ) : (
            <FileIcon fileName={creatingName || 'file.tsx'} size={14} />
          )}
          <input
            ref={createInputRef}
            type="text"
            value={creatingName}
            onChange={(e) => setCreatingName(e.target.value)}
            placeholder={creatingType === 'folder' ? 'folder_name' : 'filename.tsx'}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commitCreate();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                setCreatingType(null);
                setCreatingName('');
              }
            }}
            onBlur={() => {
              if (creatingName.trim()) {
                commitCreate();
              } else {
                setCreatingType(null);
                setCreatingName('');
              }
            }}
            className="w-full bg-transparent text-[11px] font-mono text-white outline-none placeholder:text-zinc-500"
          />
        </div>
      </div>
    );
  };

  const renderFileTree = (nodes: FileNode[], depth = 0, currentPath = '') => {
    return (
      <>
        {/* If creating at root level and this is root */}
        {depth === 0 && (creatingInFolder === 'root' || creatingInFolder === '.' || creatingInFolder === '') && creatingType !== null && (
          renderInlineCreateInput(0)
        )}

        {nodes.map((node) => {
          if (node.isFolder) {
            const isFolderOpen = expandedFolders[node.path] !== false;
            const isFolderSelected = selectedPath === node.path;

            return (
              <div key={node.id} className="select-none font-sans">
                <div
                  onClick={() => {
                    toggleFolder(node.path);
                  }}
                  onContextMenu={(e) => handleContextMenu(e, node)}
                  className={`flex items-center justify-between h-[28px] px-1.5 font-sans text-[13px] font-semibold cursor-pointer rounded-md group transition-colors duration-100 ${
                    isFolderSelected ? 'bg-white/[0.07] text-white' : 'text-zinc-300 hover:bg-white/[0.04]'
                  }`}
                  style={{ paddingLeft: `${depth * 14 + 6}px` }}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-zinc-500 group-hover:text-zinc-300 flex-shrink-0 transition-colors">
                      {isFolderOpen ? (
                        <ChevronDown size={12} strokeWidth={2.2} />
                      ) : (
                        <ChevronRight size={12} strokeWidth={2.2} />
                      )}
                    </span>
                    <FolderIcon isOpen={isFolderOpen} size={15} />
                    <span className="truncate text-zinc-300 group-hover:text-white transition-colors font-sans text-[13px] font-semibold">
                      {node.name}
                    </span>
                  </div>
                </div>

                {isFolderOpen && (
                  <div>
                    {/* Inline creation input directly inside this folder if active */}
                    {creatingInFolder === node.path && creatingType !== null && (
                      renderInlineCreateInput(depth + 1)
                    )}
                    {node.children && renderFileTree(node.children, depth + 1, node.path)}
                  </div>
                )}
              </div>
            );
          }

          const isSelected = selectedFile?.id === node.id;

          if (fileRenameId === node.id) {
            return (
              <div
                key={node.id}
                className="flex items-center h-[28px] px-2 bg-white/[0.06] rounded-md my-0.5"
                style={{ paddingLeft: `${depth * 14 + 18}px` }}
              >
                <input
                  type="text"
                  value={renameValue}
                  onChange={(e) => setRenameValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && renameValue.trim() && onRenameFile) {
                      onRenameFile(node.id, renameValue.trim());
                      setFileRenameId(null);
                    } else if (e.key === 'Escape') {
                      setFileRenameId(null);
                    }
                  }}
                  onBlur={() => {
                    if (renameValue.trim() && onRenameFile) {
                      onRenameFile(node.id, renameValue.trim());
                    }
                    setFileRenameId(null);
                  }}
                  autoFocus
                  className="w-full bg-[#09090c] border border-cyan-400 font-sans text-[13px] font-medium text-white px-1.5 py-0.5 rounded outline-none shadow-sm"
                />
              </div>
            );
          }

          return (
            <div
              key={node.id}
              onClick={() => {
                setSelectedPath(getParentPath(node.path));
                onSelectFile(node);
              }}
              onContextMenu={(e) => handleContextMenu(e, node)}
              className={`flex items-center justify-between h-[28px] px-2 font-sans text-[14px] font-medium cursor-pointer rounded-md transition-colors duration-100 select-none my-[1px] ${
                isSelected
                  ? 'bg-white/[0.09] text-white shadow-sm'
                  : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200'
              }`}
              style={{ paddingLeft: `${depth * 14 + 18}px` }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <FileIcon fileName={node.name} size={15} />
                <span className={`truncate font-sans text-[14px] ${isSelected ? 'text-white font-medium' : 'text-zinc-300'}`}>
                  {node.name}
                </span>
              </div>
            </div>
          );
        })}
      </>
    );
  };

  return (
    <aside
      ref={sidebarRef}
      className="w-full h-full border-r border-white/[0.08] bg-[#0c0c10] flex flex-col flex-shrink-0 select-none z-10 relative font-sans"
    >
      {/* Explorer Section Header with Project Name */}
      <div className="h-9 border-b border-white/[0.08] flex items-center justify-between px-3 text-[11px] font-semibold tracking-[0.06em] text-zinc-400 bg-[#0f0f14] font-sans">
        <div className="flex items-center gap-1.5 min-w-0 pr-2">
          <Folder size={13} className="text-zinc-400 flex-shrink-0" strokeWidth={1.8} />
          <span className="text-zinc-200 truncate uppercase font-semibold font-sans text-[11px]">
            {projectName}
          </span>
        </div>
        <div className="flex items-center gap-0.5 flex-shrink-0">
          <button
            onClick={() => startCreate('file')}
            title="New File"
            className="w-6 h-6 flex items-center justify-center hover:text-zinc-100 text-zinc-400 rounded-md hover:bg-white/[0.06] cursor-pointer transition-colors"
          >
            <FilePlus size={13} strokeWidth={1.8} />
          </button>
          <button
            onClick={() => startCreate('folder')}
            title="New Folder"
            className="w-6 h-6 flex items-center justify-center hover:text-zinc-100 text-zinc-400 rounded-md hover:bg-white/[0.06] cursor-pointer transition-colors"
          >
            <FolderPlus size={13} strokeWidth={1.8} />
          </button>
          <button
            onClick={onClose}
            title="Close Explorer"
            className="w-6 h-6 flex items-center justify-center hover:text-white text-zinc-500 rounded-md hover:bg-white/[0.06] cursor-pointer transition-colors"
          >
            <X size={13} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* File Tree */}
      <div
        className="flex-1 overflow-y-auto py-1 px-1"
        onClick={() => {
          if (!selectedPath) setSelectedPath('src');
        }}
        onContextMenu={handleEmptyAreaContextMenu}
      >
        {renderFileTree(files)}
      </div>

      {/* Right Click Context Menu */}
      {contextMenu && (
        <div
          ref={contextMenuRef}
          style={{
            top: `${Math.min(contextMenu.y, window.innerHeight - 240)}px`,
            left: `${Math.min(contextMenu.x, window.innerWidth - 200)}px`,
          }}
          className="fixed z-50 w-48 bg-[#13131a] border border-white/[0.12] rounded-xl shadow-2xl py-1 text-[12px] font-medium text-zinc-200 animate-scale-up select-none divide-y divide-white/[0.04]"
          onClick={(e) => e.stopPropagation()}
        >
          {contextMenu.node ? (
            <>
              <div className="px-2.5 py-1.5 text-[10px] font-mono text-cyan-300 truncate font-semibold flex items-center gap-1.5">
                {contextMenu.node.isFolder ? (
                  <FolderIcon isOpen={false} size={12} />
                ) : (
                  <FileIcon fileName={contextMenu.node.name} size={12} />
                )}
                <span className="truncate">{contextMenu.node.name}</span>
              </div>

              <div className="py-0.5">
                <button
                  onClick={() => handleStartRename(contextMenu.node!)}
                  className="w-full px-2.5 py-1.5 hover:bg-cyan-500/10 hover:text-cyan-300 flex items-center justify-between text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Edit2 size={13} className="text-cyan-400" />
                    <span>Rename</span>
                  </div>
                  <kbd className="text-[9px] font-mono text-zinc-500 bg-white/[0.04] px-1 py-0.2 rounded border border-white/[0.08]">
                    F2
                  </kbd>
                </button>

                <button
                  onClick={() => handleDelete(contextMenu.node!)}
                  className="w-full px-2.5 py-1.5 hover:bg-rose-500/15 hover:text-rose-400 flex items-center justify-between text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Trash2 size={13} className="text-rose-400" />
                    <span>Delete</span>
                  </div>
                  <kbd className="text-[9px] font-mono text-zinc-500 bg-white/[0.04] px-1 py-0.2 rounded border border-white/[0.08]">
                    Del
                  </kbd>
                </button>
              </div>

              <div className="py-0.5">
                <button
                  onClick={() => {
                    const target = contextMenu.node!.isFolder
                      ? contextMenu.node!.path
                      : getParentPath(contextMenu.node!.path);
                    startCreate('file', target);
                  }}
                  className="w-full px-2.5 py-1.5 hover:bg-white/[0.06] flex items-center gap-2 text-left cursor-pointer transition-colors text-zinc-300"
                >
                  <FilePlus size={13} className="text-cyan-400" />
                  <span>New File Here</span>
                </button>

                <button
                  onClick={() => {
                    const target = contextMenu.node!.isFolder
                      ? contextMenu.node!.path
                      : getParentPath(contextMenu.node!.path);
                    startCreate('folder', target);
                  }}
                  className="w-full px-2.5 py-1.5 hover:bg-white/[0.06] flex items-center gap-2 text-left cursor-pointer transition-colors text-zinc-300"
                >
                  <FolderPlus size={13} className="text-cyan-400" />
                  <span>New Folder Here</span>
                </button>
              </div>

              <div className="py-0.5">
                <button
                  onClick={() => handleCopyPath(contextMenu.node!)}
                  className="w-full px-2.5 py-1.5 hover:bg-white/[0.06] flex items-center gap-2 text-left cursor-pointer transition-colors text-zinc-400 hover:text-zinc-200"
                >
                  <Copy size={13} />
                  <span>Copy Full Path</span>
                </button>

                <button
                  onClick={() => handleCopyRelativePath(contextMenu.node!)}
                  className="w-full px-2.5 py-1.5 hover:bg-white/[0.06] flex items-center gap-2 text-left cursor-pointer transition-colors text-zinc-400 hover:text-zinc-200"
                >
                  <ExternalLink size={13} />
                  <span>Copy Relative Path</span>
                </button>
              </div>
            </>
          ) : (
            <div className="py-0.5">
              <div className="px-2.5 py-1.5 text-[10px] font-mono text-zinc-500 truncate font-bold uppercase">
                {projectName}
              </div>

              <button
                onClick={() => startCreate('file', 'src')}
                className="w-full px-2.5 py-1.5 hover:bg-white/[0.06] flex items-center gap-2 text-left cursor-pointer transition-colors text-zinc-300"
              >
                <FilePlus size={13} className="text-cyan-400" />
                <span>New File in src/</span>
              </button>

              <button
                onClick={() => startCreate('folder', 'src')}
                className="w-full px-2.5 py-1.5 hover:bg-white/[0.06] flex items-center gap-2 text-left cursor-pointer transition-colors text-zinc-300"
              >
                <FolderPlus size={13} className="text-cyan-400" />
                <span>New Folder in src/</span>
              </button>
            </div>
          )}
        </div>
      )}
    </aside>
  );
};
