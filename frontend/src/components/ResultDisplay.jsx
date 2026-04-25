import React from 'react';
import { ShieldCheck, ShieldAlert, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ResultDisplay = ({ result }) => {
    if (!result) return null;

    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
            style={{ marginTop: '2rem' }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div className={`status-badge ${result.safe ? 'status-safe' : 'status-unsafe'}`} style={{ padding: '0.75rem' }}>
                    {result.safe ? <ShieldCheck size={32} /> : <ShieldAlert size={32} />}
                </div>
                <div>
                    <h2 style={{ margin: 0, fontSize: '1.5rem', color: result.safe ? 'var(--success)' : 'var(--error)' }}>
                        {result.safe ? 'System is in Safe State' : 'Unsafe State Detected'}
                    </h2>
                    <p style={{ margin: '0.25rem 0 0', color: 'var(--text-muted)' }}>
                        {result.message}
                    </p>
                </div>
            </div>

            {result.safe && result.sequence.length > 0 && (
                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '1rem', marginTop: '2rem' }}>
                    <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ height: '2px', width: '20px', background: 'var(--primary)', borderRadius: '1px' }}></span>
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-dim)', letterSpacing: '0.05em' }}>Validated Execution Sequence</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                        {result.sequence.map((p, i) => (
                            <React.Fragment key={i}>
                                <motion.div 
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="status-badge status-safe"
                                    style={{ padding: '0.6rem 1.2rem', fontWeight: 700 }}
                                >
                                    {p}
                                </motion.div>
                                {i < result.sequence.length - 1 && <ChevronRight size={18} style={{ color: 'var(--text-dim)' }} />}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default ResultDisplay;

