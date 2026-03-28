import React, { useState, useEffect } from 'react'
import { roadmapData } from './data'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  CheckCircle2, 
  ShieldAlert,
  Flame,
  Award,
  Zap,
  Target
} from 'lucide-react'

// --- Components ---

const TabButton = ({ active, onClick, children, progress }) => (
  <button 
    className={`nav-pill ${active ? 'active' : ''}`}
    onClick={onClick}
    style={{ position: 'relative' }}
  >
    {children}
    {progress > 0 && (
      <span className="pill-progress-dot" style={{ 
        width: '4px', 
        height: '4px', 
        borderRadius: '50%', 
        background: progress === 100 ? 'var(--accent-green)' : 'var(--primary)',
        position: 'absolute',
        top: '6px',
        right: '8px'
      }} />
    )}
  </button>
)

const Checkbox = ({ checked, onChange }) => (
  <div 
    className={`custom-checkbox ${checked ? 'checked' : ''}`}
    onClick={(e) => {
      e.stopPropagation();
      onChange();
    }}
  >
    {checked && <CheckCircle2 size={14} strokeWidth={3} />}
  </div>
)

const TaskItem = ({ text, id, checked, onToggle }) => {
  return (
    <div className={`checkbox-container ${checked ? 'is-done' : ''}`} onClick={onToggle}>
      <Checkbox checked={checked} onChange={onToggle} />
      <span className={`task-text ${checked ? 'checked' : ''}`}>
        {text.split('**').map((part, i) => i % 2 === 1 ? <b key={i}>{part}</b> : part)}
      </span>
    </div>
  )
}

const ProgressBar = ({ progress, label, color = 'var(--primary)' }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1">
      <span className="text-xs text-muted leading-none">{label}</span>
      <span className="text-xs font-bold" style={{ color: progress === 100 ? 'var(--accent-green)' : 'inherit' }}>
        {Math.round(progress)}%
      </span>
    </div>
    <div className="progress-bar">
      <div 
        className="progress-fill" 
        style={{ 
          width: `${progress}%`,
          background: progress === 100 ? 'var(--accent-green)' : color
        }} 
      />
    </div>
  </div>
)

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [checkedItems, setCheckedItems] = useState(() => {
    const saved = localStorage.getItem('upsc_roadmap_checked')
    return saved ? JSON.parse(saved) : {}
  })

  useEffect(() => {
    localStorage.setItem('upsc_roadmap_checked', JSON.stringify(checkedItems))
  }, [checkedItems])

  const toggleTask = (taskId) => {
    setCheckedItems(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }))
  }

  const getPhaseTasks = (phase) => {
    const tasks = []
    if (phase.weeks) phase.weeks.forEach(w => w.tasks.forEach((_, i) => tasks.push(`${phase.id}-${w.id}-${i}`)))
    if (phase.months) phase.months.forEach(m => m.tasks.forEach((_, i) => tasks.push(`${phase.id}-${m.id}-${i}`)))
    if (phase.quarters) phase.quarters.forEach(q => q.tasks.forEach((_, i) => tasks.push(`${phase.id}-${q.id}-${i}`)))
    if (phase.blocks) phase.blocks.forEach(b => b.tasks.forEach((_, i) => tasks.push(`${phase.id}-${b.id}-${i}`)))
    return tasks
  }

  const getPhaseProgress = (phase) => {
    const taskIds = getPhaseTasks(phase)
    if (taskIds.length === 0) return 0
    const checkedCount = taskIds.filter(id => checkedItems[id]).length
    return (checkedCount / taskIds.length) * 100
  }

  const overallProgress = () => {
    let allTaskIds = []
    roadmapData.phases.forEach(p => {
      allTaskIds = allTaskIds.concat(getPhaseTasks(p))
    })
    if (allTaskIds.length === 0) return 0
    const checkedCount = allTaskIds.filter(id => checkedItems[id]).length
    return (checkedCount / allTaskIds.length) * 100
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <header className="mb-8 mt-4 animate-in">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <Target className="text-blue" size={28} />
          <h1 style={{ fontSize: '24px', fontWeight: 700 }}>{roadmapData.title}</h1>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>{roadmapData.status}</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }}>
          {roadmapData.metrics.map((m, i) => (
            <div key={i} className="glass-card" style={{ padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>{m.label}</div>
              <div style={{ fontSize: '14px', fontWeight: 700 }}>{m.value}</div>
            </div>
          ))}
        </div>

        <ProgressBar progress={overallProgress()} label="Overall Preparation Progress" />
        
        <nav style={{ 
          display: 'flex', 
          gap: '8px', 
          overflowX: 'auto', 
          paddingBottom: '8px',
          margin: '20px -20px',
          padding: '4px 20px',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
          position: 'sticky',
          top: '0',
          zIndex: 10,
          background: 'var(--bg-dark)'
        }}>
          <TabButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>
            Overview
          </TabButton>
          {roadmapData.phases.map(p => (
            <TabButton 
              key={p.id} 
              active={activeTab === p.id} 
              onClick={() => setActiveTab(p.id)}
              progress={getPhaseProgress(p)}
            >
              {p.title.split('—')[0].trim()}
            </TabButton>
          ))}
          <TabButton active={activeTab === 'schedules'} onClick={() => setActiveTab('schedules')}>
            Daily
          </TabButton>
        </nav>
      </header>

      <main style={{ minHeight: '60vh' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'overview' && (
              <section className="animate-in">
                <div className="glass-card mb-6" style={{ borderColor: 'rgba(251, 191, 36, 0.3)', background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.05) 0%, rgba(251, 191, 36, 0) 100%)' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <ShieldAlert className="text-amber" size={20} style={{ flexShrink: 0 }} />
                    <p style={{ fontSize: '13px', color: 'var(--accent-amber)' }}>
                      Started 3rd year BTech. Phase 1 is compressed. 
                      You must move with deliberate speed. 26 months is viable if you commit <b>today</b>.
                    </p>
                  </div>
                </div>

                <div className="section-label">Master Roadmap Phases</div>
                {roadmapData.phases.map(p => {
                  const progress = getPhaseProgress(p);
                  return (
                    <div 
                      key={p.id} 
                      className="glass-card mb-4" 
                      style={{ cursor: 'pointer', borderLeft: progress === 100 ? '4px solid var(--accent-green)' : `1px solid var(--border)` }}
                      onClick={() => setActiveTab(p.id)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <span className={`status-badge tag-${p.color}`}>{p.duration}</span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{p.range}</span>
                      </div>
                      <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '12px' }}>{p.title}</h4>
                      <ProgressBar progress={progress} label="Completion Status" color={`var(--accent-${p.color})`} />
                    </div>
                  );
                })}
              </section>
            )}

            {activeTab === 'schedules' && (
              <section className="animate-in">
                {roadmapData.schedules.map(s => (
                  <div key={s.id} className="glass-card mb-6">
                    <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>{s.title}</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>{s.subtitle}</p>
                    {s.sections.map((sect, idx) => (
                      <div key={idx} className="mb-6">
                        <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>{sect.label}</div>
                        {sect.items.map((item, i) => (
                          <div key={i} style={{ display: 'flex', gap: '12px', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                            <span className={`status-badge tag-${item.color}`} style={{ flexShrink: 0, minWidth: '94px', textAlign: 'center' }}>{item.time}</span>
                            <span style={{ fontSize: '13px' }}>{item.task}</span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </section>
            )}

            {roadmapData.phases.map(phase => phase.id === activeTab && (
              <section key={phase.id} className="animate-in">
                <div 
                  className="glass-card mb-6" 
                  style={{ 
                    borderLeft: `4px solid var(--accent-${phase.color})`,
                    background: `linear-gradient(90deg, rgba(var(--accent-${phase.color}-rgb), 0.05) 0%, transparent 100%)`
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h2 style={{ fontSize: '18px', fontWeight: 700 }}>{phase.title}</h2>
                    <span className={`status-badge tag-${phase.color}`}>{Math.round(getPhaseProgress(phase))}% Done</span>
                  </div>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{phase.description}</p>
                </div>

                {/* Sub-sections Rendering */}
                {[
                  { key: 'weeks', label: (w) => w.title, sub: (w) => w.range },
                  { key: 'months', label: (m) => m.title },
                  { key: 'quarters', label: (q) => q.title },
                  { key: 'blocks', label: (b) => b.title }
                ].map(group => phase[group.key] && phase[group.key].map(item => (
                  <div key={item.id} className="glass-card mb-4" style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
                      <h5 style={{ fontSize: '14px', fontWeight: 600 }}>{group.label(item)}</h5>
                      {group.sub && <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{group.sub(item)}</span>}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      {item.tasks.map((task, idx) => {
                        const taskId = `${phase.id}-${item.id}-${idx}`
                        return (
                          <TaskItem 
                            key={taskId}
                            id={taskId}
                            text={task}
                            checked={!!checkedItems[taskId]}
                            onToggle={() => toggleTask(taskId)}
                          />
                        )
                      })}
                    </div>
                    {item.tip && (
                      <div className="item-tip">
                        <Zap size={12} />
                        <span>{item.tip}</span>
                      </div>
                    )}
                    {item.warn && (
                      <div className="item-warn">
                        <ShieldAlert size={12} />
                        <span>{item.warn}</span>
                      </div>
                    )}
                    {item.success && (
                      <div className="item-success">
                        <CheckCircle2 size={12} />
                        <span>{item.success}</span>
                      </div>
                    )}
                  </div>
                )))}
              </section>
            ))}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer style={{ marginTop: '40px', padding: '40px 0', borderTop: '1px solid var(--border)', textAlign: 'center' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic' }}>
          "The difference between dreamers and doers is Week 1."
        </p>
        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '24px', opacity: 0.6 }}>
          <Flame className="text-amber" size={20} />
          <Award className="text-purple" size={20} />
          <Zap className="text-blue" size={20} />
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --accent-coral-rgb: 251, 113, 133;
          --accent-blue-rgb: 56, 189, 248;
          --accent-green-rgb: 74, 222, 128;
          --accent-purple-rgb: 192, 132, 252;
          --accent-amber-rgb: 251, 191, 36;
        }
        .section-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin: 32px 0 16px;
        }
        .text-amber { color: var(--accent-amber); }
        .text-blue { color: var(--accent-blue); }
        .text-purple { color: var(--accent-purple); }
        .flex { display: flex; }
        .justify-between { justify-content: space-between; }
        .items-center { align-items: center; }
        .leading-none { line-height: 1; }
        
        .item-tip, .item-warn, .item-success {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          font-size: 12px;
          padding: 10px 12px;
          border-radius: 8px;
          margin-top: 12px;
        }
        .item-tip { background: rgba(56, 189, 248, 0.05); color: var(--accent-blue); border-left: 2px solid var(--accent-blue); }
        .item-warn { background: rgba(251, 191, 36, 0.05); color: var(--accent-amber); border-left: 2px solid var(--accent-amber); }
        .item-success { background: rgba(74, 222, 128, 0.05); color: var(--accent-green); border-left: 2px solid var(--accent-green); }

        .checkbox-container.is-done {
          background: rgba(255, 255, 255, 0.01);
        }
        
        /* Smooth scale on tab hover */
        .nav-pill:active { transform: scale(0.96); }
        
        /* Hide scrollbar for nav */
        nav::-webkit-scrollbar { display: none; }
      `}} />
    </div>
  )
}
