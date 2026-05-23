'use client';
import { useEffect, useState } from 'react';

export function MobileGate({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768);
      setChecked(true);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  if (!checked) return null;

  if (isMobile) return (
    <div style={{
      background: '#080808', minHeight: '100vh', display: 'flex',
      flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '32px', textAlign: 'center', fontFamily: '"Courier New", monospace',
      color: '#f5f5f5',
    }}>
      <img src="/soundchain-icon.svg" alt="SoundChain" style={{ height: '48px', marginBottom: '32px', opacity: 0.8 }} />
      <div style={{ fontSize: '11px', letterSpacing: '6px', color: '#c8a96e', marginBottom: '16px' }}>── HEADS UP ──</div>
      <div style={{ fontFamily: '"Arial Black", sans-serif', fontSize: '36px', fontWeight: '900', lineHeight: 0.9, letterSpacing: '-1px', marginBottom: '24px' }}>
        BUILT FOR<br />
        <span style={{ color: 'transparent', WebkitTextStroke: '1.5px #f5f5f5' }}>DESKTOP</span>
      </div>
      <div style={{ fontSize: '13px', color: '#666', lineHeight: 1.8, maxWidth: '280px', marginBottom: '32px' }}>
        SoundChain is best experienced on your laptop or desktop browser.
      </div>
      <div style={{ fontSize: '11px', color: '#444', letterSpacing: '3px' }}>
        OPEN ON YOUR LAPTOP TO GET STARTED
      </div>
      <div style={{ marginTop: '48px', fontSize: '10px', color: '#2a2a2a', letterSpacing: '2px' }}>
        SOLANA DEVNET · COLOSSEUM FRONTIER 2026
      </div>
    </div>
  );

  return <>{children}</>;
}
