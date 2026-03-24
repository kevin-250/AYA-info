import React, { useState, useEffect, useCallback } from 'react';
import '../App.css';

const ColorGenerator = () => {
  const [colors, setColors] = useState([]);
  const [copyStatus, setCopyStatus] = useState(null);

  const generatePalette = useCallback(() => {
    const newColors = Array.from({ length: 6 }, () => 
      "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0").toUpperCase()
    );
    setColors(newColors);
  }, []);

  useEffect(() => {
    generatePalette();
    const handleKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault(); // Prevent page scroll
        generatePalette();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [generatePalette]);

  const copyToClipboard = (hex) => {
    navigator.clipboard.writeText(hex);
    setCopyStatus(hex);
    setTimeout(() => setCopyStatus(null), 2000);
  };

  return (
    <div className="hue-app">
      {/* Dynamic Header/Sidebar */}
      <nav className="hue-nav">
        <div className="hue-logo-section">
          <div className="hue-logo">HUE.LAB</div>
          <p className="hue-tagline">Pro Palette Generator</p>
        </div>
        
        <div className="hue-controls">
          <p className="hue-desktop-hint">Press <span>Space</span></p>
          <button className="hue-generate-btn" onClick={generatePalette}>
            Generate
          </button>
        </div>
      </nav>
      
      <main className="hue-stage">
        <div className="hue-grid">
          {colors.map((color, index) => (
            <div 
              key={index} 
              className="hue-card" 
              onClick={() => copyToClipboard(color)}
            >
              <div className="hue-swatch" style={{ backgroundColor: color }}>
                {copyStatus === color && (
                  <div className="hue-copy-overlay">Copied!</div>
                )}
              </div>
              <div className="hue-card-footer">
                <span className="hue-hex-code">{color}</span>
                <div className="hue-copy-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Floating Action Button (Optional) */}
      <button className="hue-mobile-fab" onClick={generatePalette}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
          <path d="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
      </button>
    </div>
  );
};

export default ColorGenerator;