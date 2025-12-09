import React, { useState, useEffect } from 'react';

const quotes = [
  "It looks like you're browsing a portfolio. Need help hiring this developer?",
  "Don't forget to check the Guestbook!",
  "Double-click icons to open them.",
  "I see you're trying to ignore me.",
  "Right-click the desktop for secret options!",
  "I am not a virus, trust me."
];

const Clippy = () => {
  const [msg, setMsg] = useState("Hi! I'm Clippy.");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setMsg(randomQuote);
    }, 10000); 
    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div style={{ 
      position: 'fixed', 
      bottom: '45px',
      right: '15px', 
      zIndex: 99999, 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'flex-end',
      pointerEvents: 'none' 
    }}>
      
      {/* SPEECH BUBBLE */}
      <div className="outset-border" style={{ 
        background: '#ffffe0', 
        border: '1px solid black',
        padding: '8px', 
        borderRadius: '5px', 
        marginBottom: '5px',
        maxWidth: '150px', 
        fontSize: '12px', 
        position: 'relative',
        pointerEvents: 'auto',
        boxShadow: '2px 2px 5px rgba(0,0,0,0.2)'
      }}>
        {msg}
        <button 
          onClick={() => setVisible(false)} 
          style={{ 
            position: 'absolute', top: '2px', right: '4px', 
            border: 'none', background: 'transparent', 
            cursor: 'pointer', fontWeight: 'bold', fontSize:'10px'
          }}
        >X</button>
      </div>

      {/* IMAGE */}
      <img 
        src="clippy.png"
        alt="Clippy" 
        style={{ 
          width: '200px', 
          height: 'auto',
          filter: 'drop-shadow(2px 2px 2px rgba(0,0,0,0.5))',
          pointerEvents: 'auto'
        }}
      />
    </div>
  );
};

export default Clippy;