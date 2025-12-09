import React, { useEffect, useState } from 'react';
import Window from '../OS/Window';
import { supabase } from '../../lib/supabaseClient';

const Notepad = (props) => {
  const [entries, setEntries] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchGuestbook();
  }, []);

  const fetchGuestbook = async () => {
    const { data } = await supabase.from('guestbook').select('*').order('created_at', { ascending: false });
    setEntries(data || []);
  };

  const handleSave = async () => {
    if (!newMessage.trim()) return;
    setLoading(true);
    await supabase.from('guestbook').insert({ username: 'Visitor', message: newMessage });
    setNewMessage('');
    fetchGuestbook();
    setLoading(false);
  };

  return (
    <Window {...props} title="Guestbook.txt - Notepad">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ display: 'flex', gap: '10px', paddingBottom: '5px', borderBottom: '1px solid #888', marginBottom: '5px' }}>
          <span>File</span><span>Edit</span><span>Search</span>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', background: 'white', border: '1px solid #888', padding: '5px', fontFamily: 'Consolas, monospace', fontSize: '14px' }}>
          {entries.map((entry) => (
            <div key={entry.id} style={{ marginBottom: '10px' }}>
              <strong style={{color: 'blue'}}>&lt;{entry.username || 'Anon'}&gt;</strong> {entry.message}
            </div>
          ))}
          <div style={{ borderTop: '1px dashed #ccc', marginTop: '10px', paddingTop: '10px' }}>
            <div>Leave a signature:</div>
            <textarea 
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              disabled={loading}
              style={{ width: '95%', height: '60px', border: 'none', outline: 'none', resize: 'none' }}
              placeholder="Type here..."
            />
          </div>
        </div>
        <div style={{ paddingTop: '5px', textAlign: 'right' }}>
          <button className="retro-btn" onClick={handleSave} disabled={loading}>
            {loading ? 'Saving...' : 'Save File'}
          </button>
        </div>
      </div>
    </Window>
  );
};

export default Notepad;