'use client';

import { useEffect, useRef, useState } from 'react';
import { Day, DayColor } from '@/data/itinerary';

interface AddDayModalProps {
  open: boolean;
  day?: Day | null;
  onClose: () => void;
  onSave: (data: { title: string; km: string; tip: string; color: DayColor }) => void;
}

export default function AddDayModal({ open, day, onClose, onSave }: AddDayModalProps) {
  const [title, setTitle] = useState('');
  const [km, setKm] = useState('');
  const [tip, setTip] = useState('');
  const [color, setColor] = useState<DayColor>('neutral');
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTitle(day?.title ?? '');
      setKm(day?.km ?? '');
      setTip(day?.tip ?? '');
      setColor(day?.color ?? 'neutral');
      setTimeout(() => titleRef.current?.focus(), 50);
    }
  }, [open, day]);

  const handleSave = () => {
    if (!title.trim()) {
      titleRef.current?.focus();
      return;
    }
    onSave({ title: title.trim(), km: km.trim(), tip: tip.trim(), color });
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  };

  if (!open) return null;

  return (
    <div className="modal-overlay open" onClick={(e) => e.target === e.currentTarget && onClose()} onKeyDown={handleKey}>
      <div className="modal" role="dialog" aria-modal>
        <div className="modal-header">
          <h2>{day ? 'Editar dia' : 'Adicionar dia'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fechar">✕</button>
        </div>

        <div className="form-group">
          <label>Título do dia</label>
          <input
            ref={titleRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Curitiba → Urubici"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
        </div>

        <div className="form-group">
          <label>Distância / Duração</label>
          <input
            type="text"
            value={km}
            onChange={(e) => setKm(e.target.value)}
            placeholder="Ex: ~980 km · 10–11h"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
        </div>

        <div className="form-group">
          <label>Cor do badge</label>
          <select value={color} onChange={(e) => setColor(e.target.value as DayColor)}>
            <option value="nature">Verde — Natureza</option>
            <option value="city">Azul — Cidade / Cultura</option>
            <option value="night">Roxo — Noturno / Compras</option>
            <option value="park">Âmbar — Parque / Atração</option>
            <option value="neutral">Cinza — Neutro / Deslocamento</option>
          </select>
        </div>

        <div className="form-group">
          <label>Dica do dia (opcional)</label>
          <textarea
            value={tip}
            onChange={(e) => setTip(e.target.value)}
            rows={2}
            placeholder="Ex: Reserve o bondinho com antecedência!"
          />
        </div>

        <div className="modal-footer">
          <button className="btn" onClick={onClose}>Cancelar</button>
          <button className="btn primary" onClick={handleSave}>
            {day ? 'Salvar alterações' : 'Adicionar dia'}
          </button>
        </div>
      </div>
    </div>
  );
}
