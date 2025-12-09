import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Link, useNavigate } from 'react-router-dom';

const Admin = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  const [aboutData, setAboutData] = useState({ title: '', body: '', image_url: '' });
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [status, setStatus] = useState('Checking Access...');
  const [activeTab, setActiveTab] = useState('general'); 

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate('/login'); 
      } else {
        setSession(session);
        refresh();
      }
    });
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  const refresh = async () => {
    setStatus('Loading data...');

    const { data: c } = await supabase.from('site_content').select('*').eq('section_name', 'about').single();
    if (c) setAboutData(c);

    const { data: p } = await supabase.from('projects').select('*').order('id');
    const { data: s } = await supabase.from('skills').select('*').order('id');
    const { data: k } = await supabase.from('contacts').select('*').order('id');
    
    setProjects(p || []);
    setSkills(s || []);
    setContacts(k || []);
    setStatus('Ready');
    setLoading(false);
  };

 
  const saveGeneral = async () => {
    setStatus('Saving...');
    const { error } = await supabase.from('site_content').update(aboutData).eq('section_name', 'about');
    if (error) alert(error.message);
    else { setStatus('Saved'); setTimeout(() => setStatus('Ready'), 2000); }
  };

  const updateListItem = async (table, id, field, value) => {
    setStatus('Saving...');
    await supabase.from(table).update({ [field]: value }).eq('id', id);
    setStatus('Ready');
  };

  const deleteItem = async (table, id) => {
    if(!window.confirm("Delete this?")) return;
    await supabase.from(table).delete().eq('id', id);
    refresh();
  };

  const createItem = async (table, data) => {
    await supabase.from(table).insert([data]);
    refresh();
  };

  if (loading) return <div style={{background:'#008080', height:'100vh'}}></div>;

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#008080', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'MS Sans Serif, sans-serif' }}>
      <div className="outset-border" style={{ width: '900px', height: '700px', display: 'flex', flexDirection: 'column', background: '#c0c0c0' }}>
        
        {/* HEADER */}
        <div style={{ background: '#000080', padding: '5px', color: 'white', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
          <span>System Admin - Logged in as {session?.user.email}</span>
          <button onClick={handleLogout} style={{ background:'#c0c0c0', color:'black', padding:'0 5px', border:'1px solid white', cursor:'pointer' }}>Log Off</button>
        </div>

        {/* TABS */}
        <div style={{ padding: '10px 10px 0 10px', display: 'flex', gap: '5px' }}>
          <button className="retro-btn" onClick={() => setActiveTab('general')} style={{ fontWeight: activeTab === 'general' ? 'bold' : 'normal' }}>General</button>
          <button className="retro-btn" onClick={() => setActiveTab('projects')} style={{ fontWeight: activeTab === 'projects' ? 'bold' : 'normal' }}>Projects</button>
          <button className="retro-btn" onClick={() => setActiveTab('skills')} style={{ fontWeight: activeTab === 'skills' ? 'bold' : 'normal' }}>Skills</button>
          <button className="retro-btn" onClick={() => setActiveTab('contacts')} style={{ fontWeight: activeTab === 'contacts' ? 'bold' : 'normal' }}>Contacts</button>
        </div>

        {/* CONTENT */}
        <div className="outset-border" style={{ margin: '0 10px 10px 10px', flex: 1, background: '#c0c0c0', borderTop: '2px solid white', padding: '20px', overflowY: 'auto' }}>
          
          {/* GENERAL TAB */}
          {activeTab === 'general' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', height:'100%' }}>
              <div style={{display:'flex', gap:'20px'}}>
                <div style={{flex:1}}>
                    <label><strong>Title:</strong></label>
                    <input className="inset-border" type="text" value={aboutData.title || ''} onChange={(e) => setAboutData({...aboutData, title:e.target.value})} style={{width:'100%', padding:'5px'}} />
                </div>
                <div>
                   <label><strong>Photo URL:</strong></label>
                   <input className="inset-border" type="text" value={aboutData.image_url || ''} onChange={(e) => setAboutData({...aboutData, image_url:e.target.value})} style={{width:'100%', padding:'5px'}} />
                </div>
              </div>
              <label><strong>Body:</strong></label>
              <textarea className="inset-border" value={aboutData.body || ''} onChange={(e) => setAboutData({...aboutData, body:e.target.value})} style={{flex:1, padding:'5px'}} />
              <button className="retro-btn" onClick={saveGeneral} style={{padding:'10px', fontWeight:'bold'}}>💾 Save Changes</button>
            </div>
          )}

          {/* PROJECTS TAB */}
          {activeTab === 'projects' && (
            <div>
              <button className="retro-btn" onClick={() => createItem('projects', { title: 'New App', description: '...', link: 'https://' })}>+ Add Project</button>
              <div style={{marginTop:'10px', display:'grid', gap:'10px'}}>
                {projects.map(p => (
                  <div key={p.id} className="inset-border" style={{padding:'10px', background:'white'}}>
                    <div style={{display:'flex', justifyContent:'space-between'}}>
                      <input type="text" defaultValue={p.title} onBlur={(e) => updateListItem('projects', p.id, 'title', e.target.value)} style={{fontWeight:'bold', border:'none'}} />
                      <button onClick={() => deleteItem('projects', p.id)} style={{color:'red'}}>Del</button>
                    </div>
                    <input type="text" defaultValue={p.link} onBlur={(e) => updateListItem('projects', p.id, 'link', e.target.value)} style={{width:'100%', fontSize:'12px'}} />
                    <textarea defaultValue={p.description} onBlur={(e) => updateListItem('projects', p.id, 'description', e.target.value)} style={{width:'100%', fontSize:'12px'}} rows={2} />
                  </div>
                ))}
              </div>
            </div>
          )}

           {/* SKILLS TAB */}
           {activeTab === 'skills' && (
            <div>
              <button className="retro-btn" onClick={() => createItem('skills', { name: 'New Skill', icon_url: '' })}>+ Add Skill</button>
              <div style={{marginTop:'10px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'}}>
                {skills.map(s => (
                  <div key={s.id} className="inset-border" style={{padding:'5px', background:'white', display:'flex', gap:'5px', alignItems:'center'}}>
                    <img src={s.icon_url} alt="" style={{width:'20px', height:'20px'}} />
                    <div style={{flex:1}}>
                      <input type="text" defaultValue={s.name} onBlur={(e) => updateListItem('skills', s.id, 'name', e.target.value)} style={{width:'100%'}} />
                      <input type="text" defaultValue={s.icon_url} onBlur={(e) => updateListItem('skills', s.id, 'icon_url', e.target.value)} style={{width:'100%', fontSize:'10px'}} />
                    </div>
                    <button onClick={() => deleteItem('skills', s.id)}>X</button>
                  </div>
                ))}
              </div>
            </div>
          )}

           {/* CONTACTS TAB */}
           {activeTab === 'contacts' && (
            <div>
              <button className="retro-btn" onClick={() => createItem('contacts', { name: 'New Contact', link: 'https://', icon_url: '' })}>+ Add Contact</button>
              <div style={{marginTop:'10px'}}>
                {contacts.map(c => (
                  <div key={c.id} className="inset-border" style={{padding:'5px', background:'white', marginBottom:'5px', display:'flex', gap:'5px', alignItems:'center'}}>
                    <img src={c.icon_url} alt="" style={{width:'20px', height:'20px'}} />
                    <div style={{flex:1}}>
                      <input type="text" defaultValue={c.name} onBlur={(e) => updateListItem('contacts', c.id, 'name', e.target.value)} style={{fontWeight:'bold'}} />
                      <input type="text" defaultValue={c.link} onBlur={(e) => updateListItem('contacts', c.id, 'link', e.target.value)} style={{width:'100%'}} />
                    </div>
                    <button onClick={() => deleteItem('contacts', c.id)}>X</button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
        <div style={{padding:'5px', fontSize:'12px', background:'#c0c0c0', borderTop:'1px solid #fff'}}>Status: {status}</div>
      </div>
    </div>
  );
};

export default Admin;