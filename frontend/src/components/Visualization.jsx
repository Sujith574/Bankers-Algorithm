import React from 'react';
import { Activity, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Visualization = ({ steps, currentStep }) => {
    if (!steps || steps.length === 0) return null;

    return (
        <div className="visualization-container">
            <h3><Activity size={18}/> System Execution Trace</h3>
            <div className="execution-steps">
                <AnimatePresence mode="popLayout">
                    {steps.slice(0, currentStep + 1).map((step, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, x: -20, scale: 0.95 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            className="step-item"
                        >
                            <div className="step-header">
                                <span className="step-pid">Step {i + 1}: {step.message}</span>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span className="status-badge status-safe" style={{ fontSize: '0.65rem' }}>Resource Released</span>
                                    <CheckCircle2 size={14} className="text-success" style={{ color: 'var(--success)' }} />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '0.75rem' }}>
                                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '0.5rem' }}>
                                    <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Initial Work</div>
                                    <code style={{ fontSize: '0.75rem', display: 'block' }}>[{step.workBefore.join(', ')}]</code>
                                </div>
                                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '0.5rem' }}>
                                    <div style={{ fontSize: '0.65rem', color: 'var(--text-dim)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Allocation</div>
                                    <code style={{ fontSize: '0.75rem', display: 'block' }}>[{step.allocation.join(', ')}]</code>
                                </div>
                                <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                                    <div style={{ fontSize: '0.65rem', color: 'var(--primary-light)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>Final Work</div>
                                    <code style={{ fontSize: '0.75rem', display: 'block', color: 'var(--primary-light)' }}>[{step.workAfter.join(', ')}]</code>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Visualization;

