import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, PlusCircle, TrendingUp, Database, Cpu, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import InputTable from '../components/InputTable';
import { runSimulation, requestResources } from '../services/api';

const Home = ({ onSimulationComplete }) => {
    const [numProcesses] = useState(5);
    const [numResources] = useState(3);
    const [allocation, setAllocation] = useState([]);
    const [max, setMax] = useState([]);
    const [available, setAvailable] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showRequestModal, setShowRequestModal] = useState(false);
    const [requestData, setRequestData] = useState({ processIdx: 0, request: [] });

    useEffect(() => {
        resetDefaults();
    }, []);

    const resetDefaults = () => {
        setAvailable([3, 3, 2]);
        setAllocation([
            [0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]
        ]);
        setMax([
            [7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]
        ]);
        setError(null);
    };

    const handleRun = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await runSimulation({ allocation, max, available });
            // Navigate to results page with data
            onSimulationComplete({ result: data, allocation, max, available });
        } catch (err) {
            setError('Communication failure with simulation server. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleRequest = async () => {
        try {
            const res = await requestResources({ ...requestData, available, max, allocation });
            if (res.error) return alert(res.error);
            if (res.success) {
                setAvailable(res.newState.available);
                setAllocation(res.newState.allocation);
                alert(res.message);
                setShowRequestModal(false);
            } else {
                setError(res.message);
            }
        } catch (err) {
            alert('Request failed.');
        }
    };

    const resourceData = available.map((val, i) => ({
        name: `R${i}`,
        available: val,
        total: val + allocation.reduce((acc, curr) => acc + (curr[i] || 0), 0)
    }));

    return (
        <div className="app-container">
            {/* ── HERO ── */}
            <header className="hero">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <div className="hero-badge">
                        <Cpu size={14} />
                        <span>OS Deadlock Avoidance Engine</span>
                    </div>
                    <h1>Banker's Algorithm</h1>
                    <p>Advanced Resource Allocation &amp; Deadlock Avoidance Simulator for Modern Distributed Systems.</p>
                </motion.div>
            </header>

            {/* ── ERROR BANNER ── */}
            <AnimatePresence>
                {error && (
                    <motion.div
                        className="error-banner"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <AlertCircle size={18} />
                        <span>{error}</span>
                        <button className="error-close" onClick={() => setError(null)}>✕</button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── CONTROLS ── */}
            <motion.div
                className="controls-section"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
            >
                <button onClick={handleRun} disabled={loading} className="primary btn-execute">
                    <Play size={18} />
                    {loading ? (
                        <>
                            <span className="spinner" />
                            Analyzing...
                        </>
                    ) : 'Execute Simulation'}
                </button>
                <button onClick={() => setShowRequestModal(true)} className="secondary">
                    <PlusCircle size={18} /> Resource Request
                </button>
                <button onClick={resetDefaults} className="danger">
                    <RotateCcw size={18} /> System Reset
                </button>
            </motion.div>

            {/* ── DASHBOARD ── */}
            <div className="dashboard-grid">
                <div className="main-content">
                    <div className="section-header">
                        <h2 className="section-title">System State Configuration</h2>
                        <p className="section-desc">Define the allocation matrix and maximum demand for each process.</p>
                    </div>
                    <div className="matrix-container">
                        <InputTable title="Allocation State" matrix={allocation} setMatrix={setAllocation} numResources={numResources} />
                        <InputTable title="Maximum Demand" matrix={max} setMatrix={setMax} numResources={numResources} />
                    </div>
                </div>

                <aside className="sidebar">
                    {/* Utilization Chart */}
                    <div className="card">
                        <h3><TrendingUp size={18} /> System Utilization</h3>
                        <div style={{ height: '220px', marginTop: '1.5rem' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={resourceData}>
                                    <defs>
                                        <linearGradient id="barGrad0" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.9} />
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0.3} />
                                        </linearGradient>
                                        <linearGradient id="barGrad1" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#a855f7" stopOpacity={0.9} />
                                            <stop offset="95%" stopColor="#a855f7" stopOpacity={0.3} />
                                        </linearGradient>
                                        <linearGradient id="barGrad2" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.9} />
                                            <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.3} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                    <YAxis fontSize={12} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                                        contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', fontSize: '0.85rem' }}
                                    />
                                    <Bar dataKey="available" radius={[6, 6, 0, 0]} name="Available">
                                        {resourceData.map((_, i) => (
                                            <Cell key={i} fill={`url(#barGrad${i % 3})`} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Available Vector */}
                    <div className="card">
                        <h3><Database size={18} /> Available Resources</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem', marginBottom: '1rem' }}>
                            System-wide free resource vector
                        </p>
                        <div className="avail-row">
                            {available.map((val, i) => (
                                <div key={i} className="avail-cell">
                                    <span className="avail-label">R{i}</span>
                                    <input
                                        type="number"
                                        value={val}
                                        onChange={e => {
                                            const a = [...available];
                                            a[i] = parseInt(e.target.value) || 0;
                                            setAvailable(a);
                                        }}
                                        className="avail-input"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Info Card */}
                    <div className="card info-card">
                        <h3 style={{ color: 'var(--primary-light)', marginBottom: '0.75rem' }}>How it works</h3>
                        <ol className="how-list">
                            <li>Enter the <strong>Allocation</strong> and <strong>Maximum Demand</strong> matrices.</li>
                            <li>Set the <strong>Available</strong> resource vector.</li>
                            <li>Click <strong>Execute Simulation</strong> to run the safety algorithm.</li>
                            <li>View the full step-by-step trace on the results page.</li>
                        </ol>
                    </div>
                </aside>
            </div>

            {/* ── REQUEST MODAL ── */}
            <AnimatePresence>
                {showRequestModal && (
                    <div className="modal-overlay" onClick={() => setShowRequestModal(false)}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="modal card"
                            onClick={e => e.stopPropagation()}
                        >
                            <h2>Submit Process Request</h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                                Request additional resources for a process using the Banker's protocol.
                            </p>
                            <div className="input-group">
                                <label>Process ID (0 – {numProcesses - 1})</label>
                                <input
                                    type="number"
                                    value={requestData.processIdx}
                                    onChange={e => setRequestData({ ...requestData, processIdx: parseInt(e.target.value) })}
                                    placeholder="e.g. 0"
                                    min={0}
                                    max={numProcesses - 1}
                                />
                            </div>
                            <div className="input-group">
                                <label>Resource Vector (R0 &nbsp;R1 &nbsp;R2)</label>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    {[0, 1, 2].map(i => (
                                        <input
                                            key={i}
                                            type="number"
                                            placeholder="0"
                                            min={0}
                                            onChange={e => {
                                                const r = [...(requestData.request.length === 3 ? requestData.request : [0, 0, 0])];
                                                r[i] = parseInt(e.target.value) || 0;
                                                setRequestData({ ...requestData, request: r });
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', marginTop: '2rem' }}>
                                <button className="primary" onClick={handleRequest} style={{ flex: 1 }}>Submit Request</button>
                                <button className="secondary" onClick={() => setShowRequestModal(false)}>Cancel</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* ── FOOTER ── */}
            <footer className="app-footer">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
                    <p className="footer-tagline">Computational OS Simulation Framework v2.0</p>
                    <p className="footer-credit">Architected by Vennela Barnana</p>
                </motion.div>
            </footer>
        </div>
    );
};

export default Home;
