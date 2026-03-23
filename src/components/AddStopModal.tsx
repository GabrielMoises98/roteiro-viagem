'use client';

import { useEffect, useRef, useState } from 'react';
import { StopType } from '@/data/itinerary';

interface AddStopModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: { name: string; desc: string; type: StopType }) => void;
}

const STOP_TYPES: { value: StopType; label: string }[] = [
  { value: 'nature', label: '🌿 Natureza / Trilha' },
  { value: 'city',   label: '🏛️ Cultura / Cidade' },
  { value: 'gastro', label: '🍽️ Gastronomia' },
  { value: 'night',  label: '🎶 Vida noturna / Compras' },
  { value: 'park',   label: '🎡 Parque / Atração' },
  { value: 'drive',  label: '🚗 Deslocamento' },
  { value: 'sleep',  label: '🏨 Pernoite' },
];

export default function AddStopModal({ open, onClose, onSave }: AddStopModalProps) {
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [type, setType] = useState<StopType>('nature');
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setName('');
      setDesc('');
      setType('nature');
      setTimeout(() => nameRef.current?.focus(), 50);
    }
  }, [open]);

  const handleSave = () => {
    if (!name.trim()) {
      nameRef.current?.focus();
      return;
    }
    onSave({ name: name.trim(), desc: desc.trim(), type });
  };

  if (!open) return null;

  return (
    <div className="modal-overlay open" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal>
        <div className="modal-header">
          <h2>Adicionar parada</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fechar">✕</button>
        </div>

        <div className="form-group">
          <label>Nome da parada</label>
          <input
            ref={nameRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: Morro da Igreja"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
        </div>

        <div className="form-group">
          <label>Descrição</label>
          <textarea
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={3}
            placeholder="Descreva a parada..."
          />
        </div>

        <div className="form-group">
          <label>Tipo</label>
          <select value={type} onChange={(e) => setType(e.target.value as StopType)}>
            {STOP_TYPES.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
        </div>

        <div className="modal-footer">
          <button className="btn" onClick={onClose}>Cancelar</button>
          <button className="btn primary" onClick={handleSave}>Adicionar parada</button>
        </div>
      </div>
    </div>
  );
}
