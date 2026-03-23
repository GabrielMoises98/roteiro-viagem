'use client';

import { useState, useRef, useEffect } from 'react';
import { Day, COLORS } from '@/data/itinerary';
import StopItem from './StopItem';
import InlineEdit from './InlineEdit';

interface DayCardProps {
  day: Day;
  index: number;
  defaultOpen?: boolean;
  onUpdate: (id: string, data: Partial<Day>) => void;
  onRemove: (id: string) => void;
  onEditDay: (day: Day) => void;
  onAddStop: (dayId: string) => void;
  onUpdateStop: (dayId: string, stopId: string, field: 'name' | 'desc', value: string) => void;
  onRemoveStop: (dayId: string, stopId: string) => void;
  onDragStart: (e: React.DragEvent, id: string) => void;
  onDragOver: (e: React.DragEvent, id: string) => void;
  onDrop: (e: React.DragEvent, id: string) => void;
  onDragEnd: () => void;
  isDraggingOver: boolean;
}

export default function DayCard({
  day,
  index,
  defaultOpen = false,
  onUpdate,
  onRemove,
  onEditDay,
  onAddStop,
  onUpdateStop,
  onRemoveStop,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  isDraggingOver,
}: DayCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [dragging, setDragging] = useState(false);

  useEffect(() => { setOpen(defaultOpen); }, [defaultOpen]);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const col = COLORS[day.color] || COLORS.neutral;

  const handleRemove = () => {
    if (confirmRemove) {
      onRemove(day.id);
    } else {
      setConfirmRemove(true);
      setTimeout(() => setConfirmRemove(false), 3000);
    }
  };

  const handleRemoveStop = (stopId: string) => {
    onRemoveStop(day.id, stopId);
  };

  return (
    <div
      className={`day-card ${open ? 'open' : ''} ${dragging ? 'dragging' : ''} ${isDraggingOver ? 'drag-over' : ''}`}
      data-id={day.id}
      draggable
      onDragStart={(e) => { setDragging(true); onDragStart(e, day.id); }}
      onDragOver={(e) => onDragOver(e, day.id)}
      onDrop={(e) => onDrop(e, day.id)}
      onDragEnd={() => { setDragging(false); onDragEnd(); }}
      onDragLeave={() => {}}
    >
      {/* Header */}
      <div
        className="day-header"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.closest('.day-actions') || target.closest('.inline-edit-display') || target.closest('.inline-edit-active') || target.closest('.drag-handle')) return;
          setOpen((o) => !o);
        }}
      >
        <span className="drag-handle" title="Arrastar para reordenar">⠿</span>

        <span className="day-num" style={{ background: col.bg, color: col.color }}>
          Dia {index + 1}
        </span>

        <div className="day-title-wrap">
          <InlineEdit
            value={day.title}
            onSave={(v) => onUpdate(day.id, { title: v })}
            className="day-title"
            placeholder="Título do dia..."
            as="div"
          />
        </div>

        <span className="day-km">{day.km}</span>

        <div className="day-actions">
          <button
            className="icon-btn"
            title="Editar configurações do dia"
            onClick={(e) => { e.stopPropagation(); onEditDay(day); }}
          >
            ⚙️
          </button>
          <button
            className={`icon-btn del ${confirmRemove ? 'confirm' : ''}`}
            title={confirmRemove ? 'Clique novamente para confirmar' : 'Remover dia'}
            onClick={(e) => { e.stopPropagation(); handleRemove(); }}
          >
            {confirmRemove ? '⚠️' : '🗑️'}
          </button>
        </div>

        <span className="chevron">{open ? '▼' : '▶'}</span>
      </div>

      {/* Body */}
      {open && (
        <div className="day-body">
          <div className="stops">
            {day.stops.map((stop, i) => (
              <StopItem
                key={stop.id}
                stop={stop}
                isLast={i === day.stops.length - 1}
                onUpdate={(stopId, field, value) => onUpdateStop(day.id, stopId, field, value)}
                onRemove={handleRemoveStop}
              />
            ))}
            {day.stops.length === 0 && (
              <p className="empty-stops">Nenhuma parada ainda. Adicione uma abaixo!</p>
            )}
          </div>

          {day.tip && (
            <div className="tip-box">
              <InlineEdit
                value={day.tip}
                onSave={(v) => onUpdate(day.id, { tip: v })}
                multiline
                className="tip-text"
                placeholder="Dica do dia..."
                as="p"
              />
            </div>
          )}

          <div className="day-footer-actions">
            <button className="btn" onClick={() => onAddStop(day.id)}>
              ＋ Adicionar parada
            </button>
            {!day.tip && (
              <button
                className="btn"
                onClick={() => onUpdate(day.id, { tip: '💡 Dica do dia...' })}
              >
                💡 Adicionar dica
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
