'use client';

import { useState, useRef, useEffect } from 'react';

interface InlineEditProps {
  value: string;
  onSave: (value: string) => void;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  as?: 'p' | 'h2' | 'h3' | 'span' | 'div';
}

export default function InlineEdit({
  value,
  onSave,
  multiline = false,
  className = '',
  placeholder = 'Clique para editar...',
  as: Tag = 'div',
}: InlineEditProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLTextAreaElement) {
        inputRef.current.selectionStart = inputRef.current.value.length;
      }
    }
  }, [editing]);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== value) {
      onSave(trimmed);
    } else {
      setDraft(value);
    }
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setDraft(value);
      setEditing(false);
    }
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      handleSave();
    }
    if (e.key === 'Enter' && multiline && e.ctrlKey) {
      e.preventDefault();
      handleSave();
    }
  };

  if (editing) {
    return (
      <div className="inline-edit-active">
        {multiline ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className={`inline-edit-input ${className}`}
            placeholder={placeholder}
            rows={3}
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className={`inline-edit-input ${className}`}
            placeholder={placeholder}
          />
        )}
        {multiline && (
          <span className="inline-edit-hint">Ctrl+Enter para salvar · Esc para cancelar</span>
        )}
      </div>
    );
  }

  return (
    <Tag
      className={`inline-edit-display ${className}`}
      onClick={() => setEditing(true)}
      title="Clique para editar"
    >
      {value || <span className="inline-edit-placeholder">{placeholder}</span>}
      <span className="inline-edit-pencil" aria-hidden>✏️</span>
    </Tag>
  );
}
