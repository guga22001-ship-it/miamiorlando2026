import { useState, useEffect, useRef } from 'react';

const INITIAL_DATA = {
  orlando: {
    city: 'Orlando',
    dates: '12 – 17 de Maio',
    emoji: '🏰',
    days: [
      {
        date: '12/05 — Terça',
        items: [
          {
            id: 'o1',
            text: 'Chegada em Orlando',
            type: 'flight',
            time: '',
            done: false,
            notes: '',
          },
          {
            id: 'o2',
            text: 'Orlando International Premium Outlets',
            type: 'shopping',
            time: 'Tarde',
            done: false,
            notes: 'Principal outlet de Orlando. Prioridade alta.',
          },
        ],
      },
      {
        date: '13/05 — Quarta',
        items: [
          {
            id: 'o3',
            text: 'Sawgrass Mills',
            type: 'shopping',
            time: 'Dia inteiro',
            done: false,
            notes: 'Melhor lugar pra volume de compras e variedade.',
          },
        ],
      },
      {
        date: '14/05 — Quinta',
        items: [
          {
            id: 'o4',
            text: 'Nordstrom Rack',
            type: 'shopping',
            time: 'Manhã',
            done: false,
            notes: 'Nike, On, Boss, Polo, CK e peças premium com desconto.',
          },
          {
            id: 'o5',
            text: 'Orlando Outlet Marketplace',
            type: 'shopping',
            time: 'Tarde',
            done: false,
            notes: 'Mais compacto e rápido. Nike, Adidas e lojas específicas.',
          },
        ],
      },
      {
        date: '15/05 — Sexta',
        items: [
          {
            id: 'o6',
            text: 'UNIQLO',
            type: 'shopping',
            time: 'Manhã',
            done: false,
            notes:
              'Básicos, casacos leves, oversized, dry fit e custo-benefício.',
          },
          {
            id: 'o7',
            text: 'Winter Garden Village',
            type: 'shopping',
            time: 'Tarde',
            done: false,
            notes:
              'Mais organizado e confortável. Compras tranquilas e restaurantes.',
          },
        ],
      },
      {
        date: '16/05 — Sábado 🎂',
        items: [
          {
            id: 'o8',
            text: 'Disney Springs',
            type: 'experience',
            time: 'Dia',
            done: false,
            notes: 'Mais passeio/gastronomia do que compra.',
          },
          {
            id: 'o9',
            text: '🎂 ANIVERSÁRIO — AVA MediterrAegean',
            type: 'restaurant',
            time: '20:00',
            done: false,
            notes:
              'Balada chique em Winter Park. DJ à noite, decoração absurda, vibe mediterrânea. Reservar com antecedência!',
          },
        ],
      },
      {
        date: '17/05 — Domingo',
        items: [
          {
            id: 'o10',
            text: 'Check-out & Viagem para Miami',
            type: 'flight',
            time: '',
            done: false,
            notes: '',
          },
        ],
      },
    ],
  },
  miami: {
    city: 'Miami',
    dates: '17 – 22 de Maio',
    emoji: '🌴',
    days: [
      {
        date: '17/05 — Domingo',
        items: [
          {
            id: 'm1',
            text: 'Chegada em Miami',
            type: 'flight',
            time: '',
            done: false,
            notes: '',
          },
          {
            id: 'm2',
            text: 'Miami Beach',
            type: 'experience',
            time: 'Tarde',
            done: false,
            notes: 'Passeio e praia.',
          },
        ],
      },
      {
        date: '18/05 — Segunda',
        items: [
          {
            id: 'm3',
            text: 'Wynwood Walls & Art District',
            type: 'experience',
            time: 'Manhã/Tarde',
            done: false,
            notes: 'Arte urbana, galerias, cafés e lojas.',
          },
          {
            id: 'm4',
            text: 'Amazonico Miami',
            type: 'restaurant',
            time: '20:00',
            done: false,
            notes:
              'Experiência forte, decoração absurda e opções além de seafood.',
          },
        ],
      },
      {
        date: '19/05 — Terça',
        items: [
          {
            id: 'm5',
            text: 'Design District',
            type: 'experience',
            time: 'Manhã/Tarde',
            done: false,
            notes: 'Lojas de grife, arquitetura e gastronomia.',
          },
          {
            id: 'm6',
            text: 'Casa Versace (Villa Casa Casuarina)',
            type: 'experience',
            time: 'Tarde',
            done: false,
            notes: 'Visita e fotos na Ocean Drive.',
          },
          {
            id: 'm7',
            text: 'Sexy Fish',
            type: 'restaurant',
            time: '20:30',
            done: false,
            notes:
              'Foco em experiência e ambiente. Dá pra fugir de japonês e frutos do mar.',
          },
        ],
      },
      {
        date: '20/05 — Quarta',
        items: [
          {
            id: 'm8',
            text: 'COTE Miami',
            type: 'restaurant',
            time: '20:00',
            done: false,
            notes: 'Steakhouse coreana de altíssimo nível. Top se curte carne.',
          },
        ],
      },
      {
        date: '21/05 — Quinta',
        items: [
          {
            id: 'm9',
            text: 'Novikov Miami',
            type: 'restaurant',
            time: '20:00',
            done: false,
            notes:
              "Parte italiana e grill forte. Boa opção pra carnes e comida 'safe'.",
          },
        ],
      },
      {
        date: '22/05 — Sexta',
        items: [
          {
            id: 'm10',
            text: 'Volta para o Brasil',
            type: 'flight',
            time: '',
            done: false,
            notes: '',
          },
        ],
      },
    ],
  },
};

const WISHLIST_INITIAL = {
  orlando: [
    {
      id: 'wo1',
      text: 'Sawgrass Mills',
      type: 'shopping',
      notes: 'Volume de compras e variedade',
    },
    {
      id: 'wo2',
      text: 'Nordstrom Rack',
      type: 'shopping',
      notes: 'Nike, On, Boss, Polo, CK premium com desconto',
    },
    {
      id: 'wo3',
      text: 'Orlando Outlet Marketplace',
      type: 'shopping',
      notes: 'Compacto. Nike, Adidas.',
    },
    {
      id: 'wo4',
      text: 'UNIQLO',
      type: 'shopping',
      notes: 'Básicos, casacos, dry fit',
    },
    {
      id: 'wo5',
      text: 'Orlando Intl Premium Outlets',
      type: 'shopping',
      notes: 'Principal outlet. Prioridade alta.',
    },
    {
      id: 'wo6',
      text: 'Winter Garden Village',
      type: 'shopping',
      notes: 'Organizado e confortável',
    },
    {
      id: 'wo7',
      text: 'Disney Springs',
      type: 'experience',
      notes: 'Passeio e gastronomia',
    },
    {
      id: 'wo8',
      text: 'AVA MediterrAegean',
      type: 'restaurant',
      notes: 'Balada chique, DJ, Winter Park',
    },
  ],
  miami: [
    {
      id: 'wm1',
      text: 'Wynwood',
      type: 'experience',
      notes: 'Arte urbana e galerias',
    },
    {
      id: 'wm2',
      text: 'Design District',
      type: 'experience',
      notes: 'Grifes e arquitetura',
    },
    {
      id: 'wm3',
      text: 'Miami Beach',
      type: 'experience',
      notes: 'Praia e passeio',
    },
    {
      id: 'wm4',
      text: 'Casa Versace',
      type: 'experience',
      notes: 'Ocean Drive',
    },
    {
      id: 'wm5',
      text: 'Sexy Fish',
      type: 'restaurant',
      notes: 'Experiência e ambiente premium',
    },
    {
      id: 'wm6',
      text: 'Novikov',
      type: 'restaurant',
      notes: 'Italiana e grill',
    },
    {
      id: 'wm7',
      text: 'Queen Miami Beach',
      type: 'restaurant',
      notes: 'Ambiente exclusivo',
    },
    {
      id: 'wm8',
      text: 'Claudie',
      type: 'restaurant',
      notes: 'Francês mediterrâneo',
    },
    {
      id: 'wm9',
      text: 'Casa Tua',
      type: 'restaurant',
      notes: 'Italiano clássico elegante',
    },
    {
      id: 'wm10',
      text: 'Amazonico Miami',
      type: 'restaurant',
      notes: 'Decoração absurda',
    },
    {
      id: 'wm11',
      text: 'COTE Miami',
      type: 'restaurant',
      notes: 'Steakhouse coreana top',
    },
    {
      id: 'wm12',
      text: 'Zuma',
      type: 'restaurant',
      notes: 'Japonês, vale pela experiência',
    },
    {
      id: 'wm13',
      text: 'Milos Miami',
      type: 'restaurant',
      notes: 'Focado em frutos do mar',
    },
    {
      id: 'wm14',
      text: 'Estiatorio Milos',
      type: 'restaurant',
      notes: 'Seafood grego',
    },
  ],
};

const typeConfig = {
  shopping: { icon: '🛍️', color: '#E8B4B8', label: 'Compras' },
  restaurant: { icon: '🍽️', color: '#DEB887', label: 'Restaurante' },
  experience: { icon: '✨', color: '#87CEEB', label: 'Experiência' },
  flight: { icon: '✈️', color: '#B0C4DE', label: 'Voo/Transfer' },
  other: { icon: '📌', color: '#D3D3D3', label: 'Outro' },
};

const uid = () => Math.random().toString(36).slice(2, 10);

export default function TripPlanner() {
  const [data, setData] = useState(INITIAL_DATA);
  const [wishlist, setWishlist] = useState(WISHLIST_INITIAL);
  const [activeCity, setActiveCity] = useState('orlando');
  const [view, setView] = useState('schedule'); // schedule | wishlist
  const [editingItem, setEditingItem] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [addTarget, setAddTarget] = useState(null); // { dayIndex } or "wishlist"
  const [newItem, setNewItem] = useState({
    text: '',
    type: 'other',
    time: '',
    notes: '',
  });
  const [dragItem, setDragItem] = useState(null);
  const modalRef = useRef(null);

  const cityData = data[activeCity];
  const cityWishlist = wishlist[activeCity];

  useEffect(() => {
    const handleClick = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        setShowAddModal(false);
        setEditingItem(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const toggleDone = (dayIdx, itemId) => {
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const item = next[activeCity].days[dayIdx].items.find(
        (i) => i.id === itemId
      );
      if (item) item.done = !item.done;
      return next;
    });
  };

  const deleteItem = (dayIdx, itemId) => {
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      next[activeCity].days[dayIdx].items = next[activeCity].days[
        dayIdx
      ].items.filter((i) => i.id !== itemId);
      return next;
    });
  };

  const deleteWishlistItem = (itemId) => {
    setWishlist((prev) => ({
      ...prev,
      [activeCity]: prev[activeCity].filter((i) => i.id !== itemId),
    }));
  };

  const addItemToDay = () => {
    if (!newItem.text.trim()) return;
    if (addTarget === 'wishlist') {
      setWishlist((prev) => ({
        ...prev,
        [activeCity]: [
          ...prev[activeCity],
          {
            id: uid(),
            text: newItem.text,
            type: newItem.type,
            notes: newItem.notes,
          },
        ],
      }));
    } else {
      setData((prev) => {
        const next = JSON.parse(JSON.stringify(prev));
        next[activeCity].days[addTarget.dayIndex].items.push({
          id: uid(),
          text: newItem.text,
          type: newItem.type,
          time: newItem.time,
          done: false,
          notes: newItem.notes,
        });
        return next;
      });
    }
    setNewItem({ text: '', type: 'other', time: '', notes: '' });
    setShowAddModal(false);
  };

  const moveWishlistToDay = (wishlistItemId, dayIdx) => {
    const wItem = cityWishlist.find((w) => w.id === wishlistItemId);
    if (!wItem) return;
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      next[activeCity].days[dayIdx].items.push({
        id: uid(),
        text: wItem.text,
        type: wItem.type,
        time: '',
        done: false,
        notes: wItem.notes,
      });
      return next;
    });
    setWishlist((prev) => ({
      ...prev,
      [activeCity]: prev[activeCity].filter((i) => i.id !== wishlistItemId),
    }));
  };

  const saveEdit = (dayIdx, itemId, updates) => {
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const item = next[activeCity].days[dayIdx].items.find(
        (i) => i.id === itemId
      );
      if (item) Object.assign(item, updates);
      return next;
    });
    setEditingItem(null);
  };

  const totalItems = cityData.days.reduce((a, d) => a + d.items.length, 0);
  const doneItems = cityData.days.reduce(
    (a, d) => a + d.items.filter((i) => i.done).length,
    0
  );
  const progress = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input, textarea, select, button { font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
      `}</style>

      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.headerInner}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 28 }}>🌎</span>
            <div>
              <h1 style={styles.title}>Miami & Orlando</h1>
              <p style={styles.subtitle}>12 – 22 de Maio 2026</p>
            </div>
          </div>
          <div style={styles.progressWrap}>
            <div style={styles.progressLabel}>{progress}% concluído</div>
            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: `${progress}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* CITY TABS */}
      <div style={styles.tabRow}>
        {['orlando', 'miami'].map((c) => (
          <button
            key={c}
            onClick={() => setActiveCity(c)}
            style={{
              ...styles.cityTab,
              ...(activeCity === c ? styles.cityTabActive : {}),
            }}
          >
            <span style={{ fontSize: 20 }}>
              {c === 'orlando' ? '🏰' : '🌴'}
            </span>
            <span>{c === 'orlando' ? 'Orlando' : 'Miami'}</span>
            <span style={styles.tabDates}>
              {c === 'orlando' ? '12-17 Mai' : '17-22 Mai'}
            </span>
          </button>
        ))}
      </div>

      {/* VIEW TOGGLE */}
      <div style={styles.viewToggleRow}>
        <button
          onClick={() => setView('schedule')}
          style={{
            ...styles.viewBtn,
            ...(view === 'schedule' ? styles.viewBtnActive : {}),
          }}
        >
          📅 Programação
        </button>
        <button
          onClick={() => setView('wishlist')}
          style={{
            ...styles.viewBtn,
            ...(view === 'wishlist' ? styles.viewBtnActive : {}),
          }}
        >
          💫 Wishlist ({cityWishlist.length})
        </button>
      </div>

      {/* SCHEDULE VIEW */}
      {view === 'schedule' && (
        <div style={styles.scheduleWrap}>
          {cityData.days.map((day, dayIdx) => {
            const isBirthday = day.date.includes('🎂');
            return (
              <div
                key={dayIdx}
                style={{
                  ...styles.dayCard,
                  ...(isBirthday ? styles.birthdayCard : {}),
                  animation: `fadeUp 0.4s ease ${dayIdx * 0.06}s both`,
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.outline =
                    '2px solid rgba(222,184,135,0.6)';
                }}
                onDragLeave={(e) => {
                  e.currentTarget.style.outline = 'none';
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  e.currentTarget.style.outline = 'none';
                  const wId = e.dataTransfer.getData('wishlistId');
                  if (wId) moveWishlistToDay(wId, dayIdx);
                }}
              >
                <div style={styles.dayHeader}>
                  <h3
                    style={{
                      ...styles.dayTitle,
                      ...(isBirthday ? { color: '#FFD700' } : {}),
                    }}
                  >
                    {isBirthday && <span style={{ marginRight: 6 }}>🎉</span>}
                    {day.date}
                  </h3>
                  <button
                    onClick={() => {
                      setAddTarget({ dayIndex: dayIdx });
                      setShowAddModal(true);
                    }}
                    style={styles.addBtnSmall}
                    title="Adicionar item"
                  >
                    +
                  </button>
                </div>

                {day.items.length === 0 && (
                  <p style={styles.emptyDay}>
                    Arraste um item da Wishlist ou clique em + para adicionar
                  </p>
                )}

                {day.items.map((item) => {
                  const tc = typeConfig[item.type] || typeConfig.other;
                  const isEditing =
                    editingItem?.id === item.id &&
                    editingItem?.dayIdx === dayIdx;

                  if (isEditing) {
                    return (
                      <div
                        key={item.id}
                        ref={modalRef}
                        style={styles.editInline}
                      >
                        <input
                          value={editingItem.text}
                          onChange={(e) =>
                            setEditingItem((p) => ({
                              ...p,
                              text: e.target.value,
                            }))
                          }
                          style={styles.editInput}
                          placeholder="Nome"
                        />
                        <div style={{ display: 'flex', gap: 6 }}>
                          <input
                            value={editingItem.time}
                            onChange={(e) =>
                              setEditingItem((p) => ({
                                ...p,
                                time: e.target.value,
                              }))
                            }
                            style={{ ...styles.editInput, flex: 1 }}
                            placeholder="Horário"
                          />
                          <select
                            value={editingItem.type}
                            onChange={(e) =>
                              setEditingItem((p) => ({
                                ...p,
                                type: e.target.value,
                              }))
                            }
                            style={{ ...styles.editInput, flex: 1 }}
                          >
                            {Object.entries(typeConfig).map(([k, v]) => (
                              <option key={k} value={k}>
                                {v.icon} {v.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <textarea
                          value={editingItem.notes}
                          onChange={(e) =>
                            setEditingItem((p) => ({
                              ...p,
                              notes: e.target.value,
                            }))
                          }
                          style={{
                            ...styles.editInput,
                            minHeight: 50,
                            resize: 'vertical',
                          }}
                          placeholder="Notas"
                        />
                        <div
                          style={{
                            display: 'flex',
                            gap: 8,
                            justifyContent: 'flex-end',
                          }}
                        >
                          <button
                            onClick={() => setEditingItem(null)}
                            style={styles.cancelBtn}
                          >
                            Cancelar
                          </button>
                          <button
                            onClick={() =>
                              saveEdit(dayIdx, item.id, {
                                text: editingItem.text,
                                time: editingItem.time,
                                type: editingItem.type,
                                notes: editingItem.notes,
                              })
                            }
                            style={styles.saveBtn}
                          >
                            Salvar
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={item.id}
                      style={{
                        ...styles.itemCard,
                        borderLeft: `3px solid ${tc.color}`,
                        opacity: item.done ? 0.5 : 1,
                      }}
                    >
                      <div style={styles.itemTop}>
                        <button
                          onClick={() => toggleDone(dayIdx, item.id)}
                          style={styles.checkBtn}
                        >
                          {item.done ? '✅' : '⬜'}
                        </button>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              flexWrap: 'wrap',
                            }}
                          >
                            <span style={{ fontSize: 14 }}>{tc.icon}</span>
                            <span
                              style={{
                                ...styles.itemName,
                                textDecoration: item.done
                                  ? 'line-through'
                                  : 'none',
                              }}
                            >
                              {item.text}
                            </span>
                            {item.time && (
                              <span style={styles.timeBadge}>{item.time}</span>
                            )}
                          </div>
                          {item.notes && (
                            <p style={styles.itemNotes}>{item.notes}</p>
                          )}
                        </div>
                        <div style={styles.itemActions}>
                          <button
                            onClick={() => setEditingItem({ ...item, dayIdx })}
                            style={styles.iconBtn}
                            title="Editar"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => deleteItem(dayIdx, item.id)}
                            style={styles.iconBtn}
                            title="Remover"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* WISHLIST VIEW */}
      {view === 'wishlist' && (
        <div style={styles.wishlistWrap}>
          <p style={styles.wishlistHint}>
            Arraste os itens para os dias na aba Programação, ou clique para
            adicioná-los.
          </p>
          <button
            onClick={() => {
              setAddTarget('wishlist');
              setShowAddModal(true);
            }}
            style={styles.addWishlistBtn}
          >
            + Adicionar à Wishlist
          </button>
          <div style={styles.wishlistGrid}>
            {cityWishlist.map((item, idx) => {
              const tc = typeConfig[item.type] || typeConfig.other;
              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('wishlistId', item.id);
                    setDragItem(item.id);
                  }}
                  onDragEnd={() => setDragItem(null)}
                  style={{
                    ...styles.wishlistCard,
                    borderTop: `3px solid ${tc.color}`,
                    animation: `fadeUp 0.3s ease ${idx * 0.04}s both`,
                    opacity: dragItem === item.id ? 0.4 : 1,
                    cursor: 'grab',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: 13 }}>{tc.icon}</span>
                      <span style={styles.wishlistName}>{item.text}</span>
                    </div>
                    <button
                      onClick={() => deleteWishlistItem(item.id)}
                      style={styles.iconBtn}
                    >
                      ✕
                    </button>
                  </div>
                  {item.notes && (
                    <p style={styles.wishlistNotes}>{item.notes}</p>
                  )}
                  <div style={styles.wishlistDayPicker}>
                    <span
                      style={{ fontSize: 11, color: '#999', marginRight: 4 }}
                    >
                      Mover para:
                    </span>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {cityData.days.map((d, di) => (
                        <button
                          key={di}
                          onClick={() => moveWishlistToDay(item.id, di)}
                          style={styles.dayChip}
                          title={d.date}
                        >
                          {d.date.split('—')[0].trim()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ADD MODAL */}
      {showAddModal && (
        <div style={styles.modalOverlay}>
          <div ref={modalRef} style={styles.modal}>
            <h3 style={styles.modalTitle}>
              {addTarget === 'wishlist'
                ? 'Novo item na Wishlist'
                : `Adicionar ao dia ${
                    cityData.days[addTarget?.dayIndex]?.date?.split('—')[0]
                  }`}
            </h3>
            <input
              value={newItem.text}
              onChange={(e) =>
                setNewItem((p) => ({ ...p, text: e.target.value }))
              }
              style={styles.modalInput}
              placeholder="Nome do local / atividade"
              autoFocus
            />
            <div style={{ display: 'flex', gap: 8 }}>
              {addTarget !== 'wishlist' && (
                <input
                  value={newItem.time}
                  onChange={(e) =>
                    setNewItem((p) => ({ ...p, time: e.target.value }))
                  }
                  style={{ ...styles.modalInput, flex: 1 }}
                  placeholder="Horário (ex: 14:00)"
                />
              )}
              <select
                value={newItem.type}
                onChange={(e) =>
                  setNewItem((p) => ({ ...p, type: e.target.value }))
                }
                style={{ ...styles.modalInput, flex: 1 }}
              >
                {Object.entries(typeConfig).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.icon} {v.label}
                  </option>
                ))}
              </select>
            </div>
            <textarea
              value={newItem.notes}
              onChange={(e) =>
                setNewItem((p) => ({ ...p, notes: e.target.value }))
              }
              style={{
                ...styles.modalInput,
                minHeight: 60,
                resize: 'vertical',
              }}
              placeholder="Observações / notas"
            />
            <div
              style={{
                display: 'flex',
                gap: 8,
                justifyContent: 'flex-end',
                marginTop: 4,
              }}
            >
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewItem({ text: '', type: 'other', time: '', notes: '' });
                }}
                style={styles.cancelBtn}
              >
                Cancelar
              </button>
              <button onClick={addItemToDay} style={styles.saveBtn}>
                Adicionar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESTAURANT LIST (collapsible) */}
      <RestaurantGuide activeCity={activeCity} />
    </div>
  );
}

function RestaurantGuide({ activeCity }) {
  const [open, setOpen] = useState(false);

  const restaurants = {
    orlando: [
      {
        name: 'AVA MediterrAegean',
        vibe: 'Balada chique, DJ, Winter Park',
        cuisine: 'Mediterrâneo',
        tier: '🔥🔥🔥',
        rec: 'ANIVERSÁRIO',
      },
      {
        name: 'Kres Chophouse',
        vibe: 'Steakhouse histórica no centro',
        cuisine: 'Carnes',
        tier: '🔥🔥',
      },
      {
        name: 'STK Orlando',
        vibe: 'Steakhouse moderna com DJ',
        cuisine: 'Carnes',
        tier: '🔥🔥',
      },
    ],
    miami: [
      {
        name: 'Sexy Fish',
        vibe: 'Experiência e ambiente premium',
        cuisine: 'Asiático/Variado',
        tier: '🔥🔥🔥',
      },
      {
        name: 'Novikov',
        vibe: 'Italiana + grill forte',
        cuisine: 'Italiano/Carnes',
        tier: '🔥🔥🔥',
      },
      {
        name: 'Queen Miami Beach',
        vibe: 'Ambiente exclusivo, menu variado',
        cuisine: 'Internacional',
        tier: '🔥🔥🔥',
      },
      {
        name: 'Claudie',
        vibe: 'Francês mediterrâneo sofisticado',
        cuisine: 'Francês',
        tier: '🔥🔥',
      },
      {
        name: 'Casa Tua',
        vibe: 'Italiano clássico elegante',
        cuisine: 'Italiano',
        tier: '🔥🔥🔥',
      },
      {
        name: 'Amazonico Miami',
        vibe: 'Decoração absurda, opções variadas',
        cuisine: 'Latino/Fusion',
        tier: '🔥🔥🔥',
      },
      {
        name: 'COTE Miami',
        vibe: 'Steakhouse coreana altíssimo nível',
        cuisine: 'Korean BBQ',
        tier: '🔥🔥🔥',
      },
      {
        name: 'Zuma',
        vibe: 'Japonês, experiência forte',
        cuisine: 'Japonês',
        tier: '🔥🔥',
      },
      {
        name: 'Milos Miami',
        vibe: 'Seafood grego premium',
        cuisine: 'Seafood',
        tier: '🔥',
      },
      {
        name: 'Estiatorio Milos',
        vibe: 'Seafood domina a proposta',
        cuisine: 'Seafood/Grego',
        tier: '🔥',
      },
    ],
  };

  const list = restaurants[activeCity] || [];

  return (
    <div style={styles.restaurantSection}>
      <button onClick={() => setOpen(!open)} style={styles.restaurantToggle}>
        <span>
          🍽️ Guia de Restaurantes —{' '}
          {activeCity === 'orlando' ? 'Orlando' : 'Miami'}
        </span>
        <span
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0)',
            transition: '0.2s',
          }}
        >
          ▼
        </span>
      </button>
      {open && (
        <div style={styles.restaurantList}>
          {list.map((r, i) => (
            <div
              key={i}
              style={{
                ...styles.restaurantRow,
                animation: `fadeUp 0.3s ease ${i * 0.04}s both`,
              }}
            >
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <span style={styles.rName}>{r.name}</span>
                  {r.rec && <span style={styles.recBadge}>{r.rec}</span>}
                </div>
                <p style={styles.rVibe}>{r.vibe}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={styles.rCuisine}>{r.cuisine}</span>
                <div style={{ fontSize: 13 }}>{r.tier}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'DM Sans', sans-serif",
    background:
      'linear-gradient(165deg, #0a0a0f 0%, #121218 40%, #16161f 100%)',
    minHeight: '100vh',
    color: '#e8e4df',
    paddingBottom: 60,
  },
  header: {
    background:
      'linear-gradient(135deg, rgba(222,184,135,0.12) 0%, rgba(135,206,235,0.08) 100%)',
    borderBottom: '1px solid rgba(222,184,135,0.15)',
    padding: '24px 20px 18px',
  },
  headerInner: {
    maxWidth: 700,
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 26,
    fontWeight: 700,
    background: 'linear-gradient(90deg, #DEB887, #F5DEB3, #DEB887)',
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animation: 'shimmer 4s linear infinite',
  },
  subtitle: { fontSize: 13, color: '#999', marginTop: 2 },
  progressWrap: { minWidth: 140 },
  progressLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
    textAlign: 'right',
  },
  progressBar: {
    height: 5,
    background: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #DEB887, #87CEEB)',
    borderRadius: 10,
    transition: 'width 0.5s ease',
  },

  tabRow: {
    display: 'flex',
    gap: 8,
    maxWidth: 700,
    margin: '16px auto 0',
    padding: '0 16px',
  },
  cityTab: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: '12px 8px',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: 12,
    background: 'rgba(255,255,255,0.03)',
    color: '#888',
    fontSize: 15,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  cityTabActive: {
    background: 'rgba(222,184,135,0.1)',
    borderColor: 'rgba(222,184,135,0.3)',
    color: '#DEB887',
  },
  tabDates: { fontSize: 11, color: '#666' },

  viewToggleRow: {
    display: 'flex',
    gap: 6,
    maxWidth: 700,
    margin: '12px auto 0',
    padding: '0 16px',
  },
  viewBtn: {
    padding: '8px 16px',
    border: 'none',
    borderRadius: 8,
    background: 'rgba(255,255,255,0.04)',
    color: '#777',
    fontSize: 13,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  viewBtnActive: { background: 'rgba(222,184,135,0.12)', color: '#DEB887' },

  scheduleWrap: { maxWidth: 700, margin: '16px auto 0', padding: '0 16px' },
  dayCard: {
    background: 'rgba(255,255,255,0.025)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 14,
    padding: '16px 16px 12px',
    marginBottom: 12,
    transition: 'outline 0.2s',
  },
  birthdayCard: {
    background:
      'linear-gradient(135deg, rgba(255,215,0,0.06) 0%, rgba(255,165,0,0.04) 100%)',
    border: '1px solid rgba(255,215,0,0.2)',
  },
  dayHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  dayTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 16,
    fontWeight: 600,
    color: '#ccc',
  },
  addBtnSmall: {
    width: 28,
    height: 28,
    border: '1px dashed rgba(222,184,135,0.3)',
    borderRadius: 8,
    background: 'transparent',
    color: '#DEB887',
    fontSize: 18,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight: 1,
  },
  emptyDay: {
    fontSize: 12,
    color: '#555',
    fontStyle: 'italic',
    padding: '8px 0',
  },

  itemCard: {
    background: 'rgba(255,255,255,0.03)',
    borderRadius: 10,
    padding: '10px 12px',
    marginBottom: 6,
    transition: 'all 0.2s',
  },
  itemTop: { display: 'flex', alignItems: 'flex-start', gap: 8 },
  checkBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: 16,
    padding: 0,
    marginTop: 1,
  },
  itemName: { fontSize: 14, fontWeight: 500, color: '#ddd' },
  timeBadge: {
    fontSize: 11,
    background: 'rgba(222,184,135,0.15)',
    color: '#DEB887',
    padding: '2px 8px',
    borderRadius: 6,
  },
  itemNotes: { fontSize: 12, color: '#888', marginTop: 3, lineHeight: 1.4 },
  itemActions: { display: 'flex', gap: 4 },
  iconBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: 13,
    padding: 2,
    opacity: 0.6,
  },

  editInline: {
    background: 'rgba(255,255,255,0.06)',
    borderRadius: 10,
    padding: 12,
    marginBottom: 6,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  editInput: {
    background: 'rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: '8px 10px',
    color: '#ddd',
    fontSize: 13,
    outline: 'none',
    width: '100%',
  },
  cancelBtn: {
    padding: '7px 16px',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8,
    background: 'transparent',
    color: '#999',
    fontSize: 13,
    cursor: 'pointer',
  },
  saveBtn: {
    padding: '7px 16px',
    border: 'none',
    borderRadius: 8,
    background: 'linear-gradient(90deg, #DEB887, #C8A878)',
    color: '#111',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  },

  wishlistWrap: { maxWidth: 700, margin: '16px auto 0', padding: '0 16px' },
  wishlistHint: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
    lineHeight: 1.5,
  },
  addWishlistBtn: {
    padding: '10px 20px',
    border: '1px dashed rgba(222,184,135,0.3)',
    borderRadius: 10,
    background: 'transparent',
    color: '#DEB887',
    fontSize: 13,
    cursor: 'pointer',
    marginBottom: 16,
    width: '100%',
  },
  wishlistGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280, 1fr))',
    gap: 10,
  },
  wishlistCard: {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 10,
    padding: 12,
  },
  wishlistName: { fontSize: 14, fontWeight: 500, color: '#ddd', marginLeft: 6 },
  wishlistNotes: { fontSize: 12, color: '#888', marginTop: 4 },
  wishlistDayPicker: {
    marginTop: 8,
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  dayChip: {
    padding: '3px 8px',
    border: '1px solid rgba(222,184,135,0.2)',
    borderRadius: 6,
    background: 'rgba(222,184,135,0.06)',
    color: '#bba57a',
    fontSize: 11,
    cursor: 'pointer',
  },

  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    padding: 16,
  },
  modal: {
    background: '#1a1a22',
    border: '1px solid rgba(222,184,135,0.2)',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 420,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  modalTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 18,
    color: '#DEB887',
    marginBottom: 4,
  },
  modalInput: {
    background: 'rgba(0,0,0,0.3)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 8,
    padding: '10px 12px',
    color: '#ddd',
    fontSize: 14,
    outline: 'none',
    width: '100%',
  },

  restaurantSection: {
    maxWidth: 700,
    margin: '20px auto 0',
    padding: '0 16px',
  },
  restaurantToggle: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 16px',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.06)',
    borderRadius: 12,
    color: '#ccc',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
  },
  restaurantList: { marginTop: 8 },
  restaurantRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 14px',
    background: 'rgba(255,255,255,0.02)',
    border: '1px solid rgba(255,255,255,0.04)',
    borderRadius: 10,
    marginBottom: 6,
    gap: 12,
  },
  rName: { fontSize: 14, fontWeight: 600, color: '#ddd' },
  rVibe: { fontSize: 12, color: '#888', marginTop: 2 },
  rCuisine: {
    fontSize: 11,
    color: '#999',
    background: 'rgba(255,255,255,0.05)',
    padding: '2px 8px',
    borderRadius: 6,
  },
  recBadge: {
    fontSize: 10,
    fontWeight: 700,
    color: '#111',
    background: 'linear-gradient(90deg, #FFD700, #FFA500)',
    padding: '2px 8px',
    borderRadius: 6,
    textTransform: 'uppercase',
    animation: 'pulse 2s infinite',
  },
};
