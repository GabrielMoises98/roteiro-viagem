'use client';

import { useState, useCallback, useRef } from 'react';
import { Day, Stop, INITIAL_DAYS } from '@/data/itinerary';
import DayCard from '@/components/DayCard';
import AddDayModal from '@/components/AddDayModal';
import AddStopModal from '@/components/AddStopModal';

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

export default function Home() {
  const [days, setDays] = useState<Day[]>(INITIAL_DAYS);
  const [dayModalOpen, setDayModalOpen] = useState(false);
  const [stopModalOpen, setStopModalOpen] = useState(false);
  const [editingDay, setEditingDay] = useState<Day | null>(null);
  const [addingStopDayId, setAddingStopDayId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [expandAll, setExpandAll] = useState(false);
  const dragSrcId = useRef<string | null>(null);

  const updateDay = useCallback((id: string, data: Partial<Day>) => {
    setDays((prev) => prev.map((d) => (d.id === id ? { ...d, ...data } : d)));
  }, []);

  const removeDay = useCallback((id: string) => {
    setDays((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const handleSaveDay = useCallback(
    (data: { title: string; km: string; tip: string; color: Day['color'] }) => {
      if (editingDay) {
        updateDay(editingDay.id, data);
      } else {
        const newDay: Day = { id: 'd' + uid(), stops: [], ...data };
        setDays((prev) => [...prev, newDay]);
      }
      setDayModalOpen(false);
      setEditingDay(null);
    },
    [editingDay, updateDay]
  );

  const openAddStop = useCallback((dayId: string) => {
    setAddingStopDayId(dayId);
    setStopModalOpen(true);
  }, []);

  const handleSaveStop = useCallback(
    (data: { name: string; desc: string; type: Stop['type'] }) => {
      if (!addingStopDayId) return;
      const newStop: Stop = { id: 's' + uid(), ...data };
      setDays((prev) =>
        prev.map((d) =>
          d.id === addingStopDayId ? { ...d, stops: [...d.stops, newStop] } : d
        )
      );
      setStopModalOpen(false);
      setAddingStopDayId(null);
    },
    [addingStopDayId]
  );

  const updateStop = useCallback(
    (dayId: string, stopId: string, field: 'name' | 'desc', value: string) => {
      setDays((prev) =>
        prev.map((d) =>
          d.id === dayId
            ? { ...d, stops: d.stops.map((s) => (s.id === stopId ? { ...s, [field]: value } : s)) }
            : d
        )
      );
    },
    []
  );

  const removeStop = useCallback((dayId: string, stopId: string) => {
    setDays((prev) =>
      prev.map((d) =>
        d.id === dayId ? { ...d, stops: d.stops.filter((s) => s.id !== stopId) } : d
      )
    );
  }, []);

  // Drag & Drop
  const handleDragStart = useCallback((e: React.DragEvent, id: string) => {
    dragSrcId.current = id;
    e.dataTransfer.effectAllowed = 'move';
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent, id: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverId(id);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    setDragOverId(null);
    const srcId = dragSrcId.current;
    if (!srcId || srcId === targetId) return;
    setDays((prev) => {
      const arr = [...prev];
      const srcIdx = arr.findIndex((d) => d.id === srcId);
      const tgtIdx = arr.findIndex((d) => d.id === targetId);
      const [moved] = arr.splice(srcIdx, 1);
      arr.splice(tgtIdx, 0, moved);
      return arr;
    });
    dragSrcId.current = null;
  }, []);

  const handleDragEnd = useCallback(() => {
    setDragOverId(null);
    dragSrcId.current = null;
  }, []);

  return (
    <main>
      {/* Romantic hero header */}
      <header>
        <div className="header-inner">
          <div className="header-label">Nossa Viagem</div>
          <h1>Sul do Brasil</h1>
          <p className="header-sub">
            24/jan Jaguariúna → Curitiba · 25 Serra Gaúcha · 26 Trilha + Urubici · 27 Urubici · 28 Floripa · 29 Floripa · 30 BC + Beto Carrero · 31 BC + Retorno
          </p>
          <div className="header-meta">
            <span className="meta-chip">🗓️ 24 a 31 de janeiro · <strong>{days.length} dias</strong></span>
            <span className="meta-chip">🚗 De carro</span>
            <span className="meta-chip">💑 Casal</span>
          </div>
        </div>
        <div className="header-deco" aria-hidden="true">
          <span>🌿</span><span>🏔️</span><span>🌊</span><span>🎡</span>
        </div>
      </header>

      {/* Legend */}
      <div className="legend">
        <div className="leg"><div className="leg-dot" style={{ background: '#2d6a4f' }} />Natureza / Trilha</div>
        <div className="leg"><div className="leg-dot" style={{ background: '#1d3557' }} />Cultura / Cidade</div>
        <div className="leg"><div className="leg-dot" style={{ background: '#b5451b' }} />Gastronomia</div>
        <div className="leg"><div className="leg-dot" style={{ background: '#6b2d8b' }} />Vida noturna / Compras</div>
        <div className="leg"><div className="leg-dot" style={{ background: '#7b5e00' }} />Parque / Atração</div>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <button className="btn primary" onClick={() => { setEditingDay(null); setDayModalOpen(true); }}>
          ＋ Adicionar dia
        </button>
        <button className="btn" onClick={() => setExpandAll(true)}>
          ▼ Expandir tudo
        </button>
        <button className="btn" onClick={() => setExpandAll(false)}>
          ▲ Recolher tudo
        </button>
        <button className="btn" onClick={() => window.print()}>
          🖨️ Imprimir
        </button>
        <span className="edit-hint">✏️ Clique em qualquer texto para editar</span>
      </div>

      {/* Days */}
      <div id="days-container">
        {days.map((day, i) => (
          <DayCard
            key={day.id}
            day={day}
            index={i}
            defaultOpen={expandAll || i < 2}
            onUpdate={updateDay}
            onRemove={removeDay}
            onEditDay={(d) => { setEditingDay(d); setDayModalOpen(true); }}
            onAddStop={openAddStop}
            onUpdateStop={updateStop}
            onRemoveStop={removeStop}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onDragEnd={handleDragEnd}
            isDraggingOver={dragOverId === day.id}
          />
        ))}
      </div>

      <button className="add-day-btn" onClick={() => { setEditingDay(null); setDayModalOpen(true); }}>
        ＋ Adicionar dia ao roteiro
      </button>

      {/* Modals */}
      <AddDayModal
        open={dayModalOpen}
        day={editingDay}
        onClose={() => { setDayModalOpen(false); setEditingDay(null); }}
        onSave={handleSaveDay}
      />
      <AddStopModal
        open={stopModalOpen}
        onClose={() => { setStopModalOpen(false); setAddingStopDayId(null); }}
        onSave={handleSaveStop}
      />
    </main>
  );
}
