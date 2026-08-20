import React from 'react';
import {
  Folder,
  FolderOpen,
  FileCode,
  FileText,
  FileJson,
  FileCog,
  File,
} from 'lucide-react';

export interface FileIconProps {
  fileName: string;
  size?: number;
  className?: string;
  isOpen?: boolean;
}

// Simple, clean line folder icon
export const FolderIcon: React.FC<{ isOpen?: boolean; size?: number; className?: string }> = ({
  isOpen = false,
  size = 14,
  className = '',
}) => {
  if (isOpen) {
    return (
      <FolderOpen
        size={size}
        strokeWidth={1.8}
        className={`text-amber-400/90 flex-shrink-0 ${className}`}
      />
    );
  }

  return (
    <Folder
      size={size}
      strokeWidth={1.8}
      className={`text-amber-400/90 flex-shrink-0 ${className}`}
    />
  );
};

// Simple, clean line file icons
export const FileIcon: React.FC<FileIconProps> = ({
  fileName,
  size = 14,
  className = '',
}) => {
  const lower = fileName.toLowerCase();

  // Code files (.tsx, .ts, .jsx, .js, .html, .css)
  if (
    lower.endsWith('.tsx') ||
    lower.endsWith('.ts') ||
    lower.endsWith('.jsx') ||
    lower.endsWith('.js') ||
    lower.endsWith('.css') ||
    lower.endsWith('.html')
  ) {
    return (
      <FileCode
        size={size}
        strokeWidth={1.8}
        className={`text-cyan-400 flex-shrink-0 ${className}`}
      />
    );
  }

  // JSON and config files (.json)
  if (lower.endsWith('.json')) {
    return (
      <FileJson
        size={size}
        strokeWidth={1.8}
        className={`text-yellow-400/90 flex-shrink-0 ${className}`}
      />
    );
  }

  // Config & Git files (.env, .gitignore, config)
  if (lower.startsWith('.env') || lower.includes('git') || lower.includes('config')) {
    return (
      <FileCog
        size={size}
        strokeWidth={1.8}
        className={`text-purple-400 flex-shrink-0 ${className}`}
      />
    );
  }

  // Markdown & Documentation (.md, .txt)
  if (lower.endsWith('.md') || lower.endsWith('.txt')) {
    return (
      <FileText
        size={size}
        strokeWidth={1.8}
        className={`text-emerald-400/90 flex-shrink-0 ${className}`}
      />
    );
  }

  // Simple generic file
  return (
    <File
      size={size}
      strokeWidth={1.8}
      className={`text-zinc-400 flex-shrink-0 ${className}`}
    />
  );
};
