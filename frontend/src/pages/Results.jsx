import React, { useState, useEffect } from 'react';
import {
    ArrowLeft, ShieldCheck, ShieldAlert, ChevronRight,
    Activity, CheckCircle2, BarChart2, Table2, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip,
    ResponsiveContainer, Cell, Legend
} from 'recharts';
import Visualization from '../components/Visualization';

/* ─── tiny helper ─── */
const Pill = ({ children, variant = 'safe' }) => (
    <span className={`status-badge status-${variant}`}>{children}</span>
);

/* ─── Need Matrix derived from allocation + max ─── */
const NeedTable = ({ allocation, max, numResources }) => {
    const need = allocation.map((row, i) => row.map((val, j) => max[i][j] - val));
    return (
        <div className="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>Process</th>
                        {Array.from({ length: numResources }).map((_, i) => <th key={i}>R{i}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {need.map((row, i) => (
                        <tr key={i}>
                            <td><strong>P{i}</strong></td>
                            {row.map((v, j) => (
                                <td key={j} style={{ color: v <= 0 ? 'var(--success)' : 'inherit' }}>
                                    {v}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

/* ─── Main Results Page ─── */
const Results = ({ data, onBack }) => {
    const { result, allocation, max, available } = data;
    const [currentStep, setCurrentStep] = useState(-1);
    const [isPlaying, setIsPlaying] = useState(false);
    const [activeTab, setActiveTab] = useState('trace'); // 'trace' | 'matrices' | 'chart'
    const numResources = available.length;

    /* Auto-play the execution steps when the page loads */
    useEffect(() => {
        if (result.safe && result.steps?.length > 0) {
            let step = 0;
            setIsPlaying(true);
            const interval = setInterval(() => {
                setCurrentStep(step);
                step++;
                if (step >= result.steps.length) {
                    clearInterval(interval);
                    setIsPlaying(false);
                }
            }, 900);
            return () => clearInterval(interval);
        }
    }, [result]);

    /* Resource chart data */
    const chartData = available.map((val, i) => ({
        name: `R${i}`,
        Available: val,
        Allocated: allocation.reduce((acc, row) => acc + (row[i] || 0), 0),
        Total: val + allocation.reduce((acc, row) => acc + (row[i] || 0), 0),
    }));

    const tabs = [
        { id: 'trace', label: 'Execution Trace', icon: <Activity size={15} /> },
        { id: 'matrices', label: 'State Matrices', icon: <Table2 size={15} /> },
        { id: 'chart', label: 'Resource Chart', icon: <BarChart2 size={15} /> },
    ];

    return (
        <div className="app-container results-page">

            {/* ── TOP NAV ── */}
            <motion.nav
                className="results-nav"
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <button className="back-btn" onClick={onBack}>
                    <ArrowLeft size={18} />
                    <span>Back to Input</span>
                </button>
                <div className="nav-brand">
                    <span className="nav-brand-icon">⊖</span>
                    Banker's Algorithm
                </div>
                <button className="secondary back-btn-right" onClick={onBack}>
                    ＋ New Simulation
                </button>
            </motion.nav>

            {/* ── STATUS HERO ── */}
            <motion.section
                className={`results-hero ${result.safe ? 'results-hero--safe' : 'results-hero--unsafe'}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
            >
                <div className="results-hero-icon">
                    {result.safe
                        ? <ShieldCheck size={52} strokeWidth={1.5} />
                        : <ShieldAlert size={52} strokeWidth={1.5} />}
                </div>
                <div>
                    <h1 className="results-hero-title">
                        {result.safe ? 'System is in a Safe State' : 'Unsafe State Detected'}
                    </h1>
                    <p className="results-hero-sub">{result.message}</p>

                    {result.safe && result.sequence?.length > 0 && (
                        <div className="safe-sequence">
                            <span className="safe-seq-label">Safe Sequence:</span>
                            {result.sequence.map((p, i) => (
                                <React.Fragment key={i}>
                                    <motion.span
                                        className="seq-badge"
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.4 + i * 0.12 }}
                                    >
                                        {p}
                                    </motion.span>
                                    {i < result.sequence.length - 1 && (
                                        <ChevronRight size={16} className="seq-arrow" />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    )}
                </div>
            </motion.section>

            {/* ── STATS ROW ── */}
            <motion.div
                className="stats-row"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <div className="stat-card">
                    <span className="stat-num">{allocation.length}</span>
                    <span className="stat-label">Processes</span>
                </div>
                <div className="stat-card">
                    <span className="stat-num">{numResources}</span>
                    <span className="stat-label">Resource Types</span>
                </div>
                <div className="stat-card">
                    <span className="stat-num">{result.steps?.length ?? 0}</span>
                    <span className="stat-label">Steps Executed</span>
                </div>
                <div className="stat-card">
                    <span className={`stat-num ${result.safe ? 'stat-safe' : 'stat-unsafe'}`}>
                        {result.safe ? 'SAFE' : 'UNSAFE'}
                    </span>
                    <span className="stat-label">Final Status</span>
                </div>
            </motion.div>

            {/* ── TABS ── */}
            <div className="tabs-bar">
                {tabs.map(t => (
                    <button
                        key={t.id}
                        className={`tab-btn ${activeTab === t.id ? 'tab-btn--active' : ''}`}
                        onClick={() => setActiveTab(t.id)}
                    >
                        {t.icon} {t.label}
                    </button>
                ))}
            </div>

            {/* ── TAB CONTENT ── */}
            <AnimatePresence mode="wait">
                {activeTab === 'trace' && (
                    <motion.div
                        key="trace"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="tab-panel"
                    >
                        {result.safe ? (
                            <Visualization steps={result.steps} currentStep={currentStep} />
                        ) : (
                            <div className="card unsafe-info">
                                <Info size={24} style={{ color: 'var(--error)', marginBottom: '1rem' }} />
                                <h3>No safe execution sequence exists.</h3>
                                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                    The current resource allocation would lead to a deadlock.
                                    Adjust the allocation or maximum demand matrices and try again.
                                </p>
                                <button className="primary" onClick={onBack} style={{ marginTop: '1.5rem', width: 'fit-content' }}>
                                    <ArrowLeft size={16} /> Re-configure System
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}

                {activeTab === 'matrices' && (
                    <motion.div
                        key="matrices"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="tab-panel"
                    >
                        <div className="matrix-container">
                            {/* Allocation */}
                            <div className="card matrix-card">
                                <h3>Allocation Matrix</h3>
                                <div className="table-wrapper">
                                    <table>
                                        <thead><tr><th>Process</th>{Array.from({ length: numResources }).map((_, i) => <th key={i}>R{i}</th>)}</tr></thead>
                                        <tbody>
                                            {allocation.map((row, i) => (
                                                <tr key={i}>
                                                    <td><strong>P{i}</strong></td>
                                                    {row.map((v, j) => <td key={j}>{v}</td>)}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Maximum */}
                            <div className="card matrix-card">
                                <h3>Maximum Demand</h3>
                                <div className="table-wrapper">
                                    <table>
                                        <thead><tr><th>Process</th>{Array.from({ length: numResources }).map((_, i) => <th key={i}>R{i}</th>)}</tr></thead>
                                        <tbody>
                                            {max.map((row, i) => (
                                                <tr key={i}>
                                                    <td><strong>P{i}</strong></td>
                                                    {row.map((v, j) => <td key={j}>{v}</td>)}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Need */}
                            <div className="card matrix-card">
                                <h3>Need Matrix <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', fontWeight: 400 }}>(Max − Allocation)</span></h3>
                                <NeedTable allocation={allocation} max={max} numResources={numResources} />
                            </div>

                            {/* Available */}
                            <div className="card matrix-card">
                                <h3>Available Resources</h3>
                                <div className="table-wrapper">
                                    <table>
                                        <thead><tr>{Array.from({ length: numResources }).map((_, i) => <th key={i}>R{i}</th>)}</tr></thead>
                                        <tbody>
                                            <tr>{available.map((v, i) => <td key={i}>{v}</td>)}</tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'chart' && (
                    <motion.div
                        key="chart"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="tab-panel"
                    >
                        <div className="card">
                            <h3><BarChart2 size={18} /> Resource Distribution</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                                Breakdown of available vs allocated resources by type.
                            </p>
                            <div style={{ height: '380px', marginTop: '2rem' }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={chartData} barGap={8}>
                                        <defs>
                                            <linearGradient id="gradAvail" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.9} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0.3} />
                                            </linearGradient>
                                            <linearGradient id="gradAlloc" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.9} />
                                                <stop offset="95%" stopColor="#a855f7" stopOpacity={0.3} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="name" fontSize={13} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                        <YAxis fontSize={13} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                        <Tooltip
                                            contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                                        />
                                        <Legend />
                                        <Bar dataKey="Available" fill="url(#gradAvail)" radius={[6, 6, 0, 0]} />
                                        <Bar dataKey="Allocated" fill="url(#gradAlloc)" radius={[6, 6, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── BOTTOM CTA ── */}
            <motion.div
                className="results-cta"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <button className="primary btn-large" onClick={onBack}>
                    <ArrowLeft size={18} /> Run Another Simulation
                </button>
            </motion.div>

            <footer className="app-footer">
                <p className="footer-tagline">Computational OS Simulation Framework v2.0</p>
                <p className="footer-credit">Architected by Vennela Barnana</p>
            </footer>
        </div>
    );
};

export default Results;
