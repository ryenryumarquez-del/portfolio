import React, { useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("Invalid Password or User.");
      setLoading(false);
    } else {
      navigate('/admin');
    }
  };

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#008080', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="outset-border" style={{ background: '#c0c0c0', padding: '2px', width: '350px' }}>
        
        {/* HEADER */}
        <div style={{ background: '#000080', color: 'white', fontWeight: 'bold', padding: '5px', marginBottom: '15px' }}>
          Welcome to Windows
        </div>

        {/* BODY */}
        <div style={{ display: 'flex', gap: '15px', padding: '10px' }}>
          <img src="https://win98icons.alexmeub.com/icons/png/key_win-4.png" alt="Key" style={{ width: '48px', height: '48px' }} />
          
          <div style={{ flex: 1 }}>
            <p style={{ marginTop: 0, fontSize: '13px' }}>Type a user name and password to log on to Windows.</p>
            
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px' }}>User name:</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="inset-border"
                  style={{ width: '100%', padding: '3px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px' }}>Password:</label>
                <input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  className="inset-border"
                  style={{ width: '100%', padding: '3px' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="submit" className="retro-btn" style={{ width: '60px', fontWeight: 'bold' }} disabled={loading}>
                  {loading ? '...' : 'OK'}
                </button>
                <button type="button" className="retro-btn" style={{ width: '60px' }} onClick={() => navigate('/')}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;