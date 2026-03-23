'use client';

import { Stop, COLORS, ICONS, TAGS } from '@/data/itinerary';
import InlineEdit from './InlineEdit';

interface StopItemProps {
  stop: Stop;
  isLast: boolean;
  onUpdate: (id: string, field: 'name' | 'desc', value: string) => void;
  onRemove: (id: string) => void;
}

export default function StopItem({ stop, isLast, onUpdate, onRemove }: StopItemProps) {
  const col = COLORS[stop.type] || COLORS.neutral;
  const icon = ICONS[stop.type] || '📍';
  const tags = TAGS[stop.type] || [];

  return (
    <div className={`stop ${isLast ? 'stop-last' : ''}`}>
      <div className="stop-left">
        <div className="stop-icon" style={{ background: col.bg, color: col.color }}>
          {icon}
        </div>
        {!isLast && <div className="stop-line" />}
      </div>

      <div className="stop-info">
        <InlineEdit
          value={stop.name}
          onSave={(v) => onUpdate(stop.id, 'name', v)}
          className="stop-name"
          placeholder="Nome da parada..."
          as="div"
        />
        <InlineEdit
          value={stop.desc}
          onSave={(v) => onUpdate(stop.id, 'desc', v)}
          multiline
          className="stop-desc"
          placeholder="Descrição da parada..."
          as="p"
        />
        {tags.length > 0 && (
          <div className="stop-tags">
            {tags.map((t, i) => (
              <span key={i} className="tag" style={{ background: t.bg, color: t.color }}>
                {t.label}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="stop-actions">
        <button
          className="icon-btn del"
          title="Remover parada"
          onClick={() => onRemove(stop.id)}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
