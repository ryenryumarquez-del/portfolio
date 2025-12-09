import React, { useEffect, useState, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useAudio } from '../hooks/useAudio';


import Window from '../components/OS/Window';
import Icon from '../components/OS/Icon';
import Taskbar from '../components/OS/Taskbar';
import BootSequence from '../components/OS/BootSequence';
import BSOD from '../components/OS/BSOD';


import Winamp from '../components/Apps/Winamp';
import Notepad from '../components/Apps/Notepad';
import Explorer from '../components/Apps/Explorer';
import Clippy from '../components/Apps/Clippy';
import Terminal from '../components/Apps/Terminal';
import ControlPanel from '../components/Apps/ControlPanel';
import CalendarApp from '../components/Apps/CalendarApp';


import { FaUser, FaFolderOpen, FaEnvelope, FaTrash, FaMusic, FaExclamationTriangle, FaTerminal, FaCog, FaGlobe, FaAddressBook, FaTools } from 'react-icons/fa';

const Desktop = () => {
  const { play } = useAudio();
  const [booted, setBooted] = useState(false);
  const [crashed, setCrashed] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [bgStyle, setBgStyle] = useState({ type: 'image', value: '/wallpaper.jpg' });

  
  const [content, setContent] = useState({});
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [contacts, setContacts] = useState([]);


  const [iconSize, setIconSize] = useState('normal'); 
  const [selectedIcon, setSelectedIcon] = useState(null); 
  

  const [windows, setWindows] = useState({
    about: { open: false, minimized: false },
    projects: { open: false, minimized: false },
    skills: { open: false, minimized: false },
    contacts: { open: false, minimized: false },
    winamp: { open: false, minimized: false },
    notepad: { open: false, minimized: false },
    explorer: { open: false, minimized: false, url: '' },
    terminal: { open: false, minimized: false },
    controlPanel: { open: false, minimized: false },
    calendar: { open: false, minimized: false },
  });
  
  const [zIndices, setZIndices] = useState({ about: 1, projects: 1, skills: 1, contacts: 1, winamp: 1, notepad: 1, explorer: 1, terminal: 1, controlPanel: 1, calendar: 1 });


  const [contextMenu, setContextMenu] = useState(null);
  const [selectionBox, setSelectionBox] = useState(null);
  const dragStart = useRef(null);

  useEffect(() => {
    if (booted && !crashed) {
      play('startup');
      fetchData();
    }
  }, [booted, crashed]);

  const fetchData = async () => {
    setLoadingData(true);
    document.body.style.cursor = 'wait';
    setTimeout(async () => {
      const { data: c } = await supabase.from('site_content').select('*');
      const { data: p } = await supabase.from('projects').select('*');
      const { data: s } = await supabase.from('skills').select('*');
      const { data: k } = await supabase.from('contacts').select('*');
      
      const contentMap = {};
      c?.forEach(item => contentMap[item.section_name] = item);
      setContent(contentMap);
      setProjects(p || []);
      setSkills(s || []);
      setContacts(k || []);
      
      setLoadingData(false);
      document.body.style.cursor = 'default';
    }, 1500);
  };

  const handleBgChange = (wp) => {
    if(wp.url) setBgStyle({ type: 'image', value: wp.url });
    else setBgStyle({ type: 'color', value: wp.color });
  };

  const openWindow = (key, extraData = {}) => {
    play('click');
    setWindows(prev => ({ ...prev, [key]: { open: true, minimized: false, ...extraData } }));
    bringToFront(key);
  };

  const closeWindow = (key) => setWindows(prev => ({ ...prev, [key]: { ...prev[key], open: false } }));
  const minimizeWindow = (key) => setWindows(prev => ({ ...prev, [key]: { ...prev[key], minimized: true } }));
  
  const bringToFront = (key) => {
    play('click');
    const highestZ = Math.max(...Object.values(zIndices));
    setZIndices(prev => ({ ...prev, [key]: highestZ + 1 }));
  };

  // MOUSE LOGIC (Kept Short)
  const handleContextMenu = (e) => { e.preventDefault(); if(!e.target.closest('.taskbar-container')) setContextMenu({ x: e.clientX, y: e.clientY }); };
  const handleMouseDown = (e) => {
    if (e.target.closest('.context-menu')) return; setContextMenu(null);
    if (e.target.closest('.desktop-icon')) return; 
    setSelectedIcon(null);
    if (e.target === e.currentTarget) { dragStart.current = { x: e.clientX, y: e.clientY }; setSelectionBox({ x: e.clientX, y: e.clientY, width: 0, height: 0 }); }
  };
  const handleMouseMove = (e) => {
    if (!dragStart.current) return;
    setSelectionBox({ x: Math.min(e.clientX, dragStart.current.x), y: Math.min(e.clientY, dragStart.current.y), width: Math.abs(e.clientX - dragStart.current.x), height: Math.abs(e.clientY - dragStart.current.y) });
  };
  const handleMouseUp = () => { dragStart.current = null; setSelectionBox(null); };

  if (crashed) return <BSOD onRestart={() => { setCrashed(false); setBooted(false); }} />;
  if (!booted) return <BootSequence onComplete={() => setBooted(true)} />;

  return (
    <div 
      className="desktop-bg" 
      style={{ backgroundImage: bgStyle.type === 'image' ? `url(${bgStyle.value})` : 'none', backgroundColor: bgStyle.type === 'color' ? bgStyle.value : 'transparent' }}
      onContextMenu={handleContextMenu} onMouseDown={handleMouseDown} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}
    >
      <div className="crt-overlay"></div>
      <Clippy />
      {selectionBox && <div style={{position:'absolute', border:'1px dotted white', background:'rgba(0,0,255,0.2)', left:selectionBox.x, top:selectionBox.y, width:selectionBox.width, height:selectionBox.height, pointerEvents:'none', zIndex:999}} />}
      
      {contextMenu && (
        <div className="outset-border context-menu" style={{position:'absolute', top:contextMenu.y, left:contextMenu.x, width:'160px', zIndex:10000, background:'#c0c0c0', padding:'2px', display:'flex', flexDirection:'column'}}>
          <button className="retro-btn" onClick={() => { setIconSize(prev => prev === 'normal' ? 'large' : 'normal'); setContextMenu(null); }}>View: {iconSize === 'normal' ? 'Large' : 'Small'}</button>
          <button className="retro-btn" onClick={() => { setContextMenu(null); window.location.reload(); }}>Refresh</button>
          <hr style={{width:'95%', border:'0', borderTop:'1px solid #888', margin:'2px auto'}}/>
          <button className="retro-btn" onClick={() => { setContextMenu(null); openWindow('controlPanel'); }}>Properties</button>
        </div>
      )}

      {/* --- DESKTOP ICONS --- */}
      <div className="desktop-grid">
        <div className="desktop-icon"><Icon label="About Me" icon={<FaUser color="#000080" />} size={iconSize} selected={selectedIcon==='about'} onClick={() => setSelectedIcon('about')} onDoubleClick={() => openWindow('about')} /></div>
        <div className="desktop-icon"><Icon label="My Projects" icon={<FaFolderOpen color="#FFD700" />} size={iconSize} selected={selectedIcon==='projects'} onClick={() => setSelectedIcon('projects')} onDoubleClick={() => openWindow('projects')} /></div>
        <div className="desktop-icon"><Icon label="My Skills" icon={<FaTools color="#44AA44" />} size={iconSize} selected={selectedIcon==='skills'} onClick={() => setSelectedIcon('skills')} onDoubleClick={() => openWindow('skills')} /></div>
        <div className="desktop-icon"><Icon label="Contacts" icon={<FaAddressBook color="#AA4444" />} size={iconSize} selected={selectedIcon==='contacts'} onClick={() => setSelectedIcon('contacts')} onDoubleClick={() => openWindow('contacts')} /></div>
        
        <div className="desktop-icon"><Icon label="Internet Explorer" icon={<FaGlobe color="#2255AA" />} size={iconSize} selected={selectedIcon==='explorer'} onClick={() => setSelectedIcon('explorer')} onDoubleClick={() => openWindow('explorer')} /></div>
        <div className="desktop-icon"><Icon label="Guestbook.txt" icon={<FaEnvelope color="#fff" />} size={iconSize} selected={selectedIcon==='notepad'} onClick={() => setSelectedIcon('notepad')} onDoubleClick={() => openWindow('notepad')} /></div>
        <div className="desktop-icon"><Icon label="Winamp" icon={<FaMusic color="orange" />} size={iconSize} selected={selectedIcon==='winamp'} onClick={() => setSelectedIcon('winamp')} onDoubleClick={() => openWindow('winamp')} /></div>
        <div className="desktop-icon"><Icon label="MS-DOS" icon={<FaTerminal color="black" />} size={iconSize} selected={selectedIcon==='terminal'} onClick={() => setSelectedIcon('terminal')} onDoubleClick={() => openWindow('terminal')} /></div>
        <div className="desktop-icon"><Icon label="Control Panel" icon={<FaCog color="gray" />} size={iconSize} selected={selectedIcon==='cp'} onClick={() => setSelectedIcon('cp')} onDoubleClick={() => openWindow('controlPanel')} /></div>
        <div className="desktop-icon"><Icon label="DO NOT OPEN" icon={<FaExclamationTriangle color="red" />} size={iconSize} selected={selectedIcon==='bsod'} onClick={() => setSelectedIcon('bsod')} onDoubleClick={() => { play('error'); setCrashed(true); }} /></div>
      </div>

      {/* --- WINDOWS --- */}

      {/* 1. ABOUT ME (UPDATED WITH PHOTO) */}
      <Window id="about" title="About Me" isOpen={windows.about.open} isMinimized={windows.about.minimized} onClose={() => closeWindow('about')} onMinimize={() => minimizeWindow('about')} zIndex={zIndices.about} onFocus={() => bringToFront('about')} x={50} y={50} isLoading={loadingData}>
        <div style={{padding:'20px', background:'white', height:'100%', display:'flex', gap:'20px'}}>
          <div style={{width:'150px', flexShrink:0}}>
             {content.about?.image_url && (
               <div className="outset-border" style={{padding:'5px', background:'#c0c0c0'}}>
                 <img src={content.about.image_url} alt="Me" style={{width:'100%', height:'auto', display:'block', border:'1px solid #888'}} />
               </div>
             )}
          </div>
          <div>
            <h3 style={{marginTop:0}}>{content.about?.title}</h3>
            <p style={{lineHeight:1.5}}>{content.about?.body}</p>
          </div>
        </div>
      </Window>

      {/* 2. MY PROJECTS */}
      <Window id="projects" title="C:\Projects" isOpen={windows.projects.open} isMinimized={windows.projects.minimized} onClose={() => closeWindow('projects')} onMinimize={() => minimizeWindow('projects')} zIndex={zIndices.projects} onFocus={() => bringToFront('projects')} x={150} y={100} isLoading={loadingData}>
        <div style={{background:'white', height:'100%', padding:'10px', display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(80px, 1fr))', alignContent:'start'}}>
          {projects.map(proj => (
            <div key={proj.id} className="desktop-icon-hover" style={{textAlign:'center', cursor:'pointer', padding:'5px'}} onDoubleClick={() => openWindow('explorer', { url: proj.link })}>
              <FaFolderOpen size={32} color="#FFD700" />
              <div style={{fontSize:'11px', marginTop:'2px'}}>{proj.title}</div>
            </div>
          ))}
        </div>
      </Window>

      {/* 3. MY SKILLS (LOGOS) */}
      <Window id="skills" title="C:\System\Skills" isOpen={windows.skills.open} isMinimized={windows.skills.minimized} onClose={() => closeWindow('skills')} onMinimize={() => minimizeWindow('skills')} zIndex={zIndices.skills} onFocus={() => bringToFront('skills')} x={200} y={150} isLoading={loadingData}>
        <div style={{background:'white', height:'100%', padding:'10px', display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(80px, 1fr))', alignContent:'start'}}>
          {skills.map(s => (
            <div key={s.id} className="desktop-icon-hover" style={{textAlign:'center', padding:'10px', display:'flex', flexDirection:'column', alignItems:'center'}}>
              {s.icon_url ? <img src={s.icon_url} alt={s.name} style={{width:'40px', height:'40px', objectFit:'contain'}} /> : <FaTools size={32} color="#44AA44" />}
              <div style={{fontSize:'11px', marginTop:'5px'}}>{s.name}</div>
            </div>
          ))}
        </div>
      </Window>

      {/* 4. CONTACTS (CLICKABLE) */}
      <Window id="contacts" title="C:\Users\Admin\Contacts" isOpen={windows.contacts.open} isMinimized={windows.contacts.minimized} onClose={() => closeWindow('contacts')} onMinimize={() => minimizeWindow('contacts')} zIndex={zIndices.contacts} onFocus={() => bringToFront('contacts')} x={250} y={200} isLoading={loadingData}>
        <div style={{background:'white', height:'100%', padding:'10px', display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(80px, 1fr))', alignContent:'start'}}>
          {contacts.map(c => (
            <div key={c.id} className="desktop-icon-hover" style={{textAlign:'center', cursor:'pointer', padding:'5px'}} onDoubleClick={() => openWindow('explorer', { url: c.link })}>
              {c.icon_url ? <img src={c.icon_url} alt={c.name} style={{width:'32px', height:'32px'}} /> : <FaAddressBook size={32} color="#AA4444" />}
              <div style={{fontSize:'11px', marginTop:'2px'}}>{c.name}</div>
              <div style={{fontSize:'9px', color:'blue', textDecoration:'underline'}}>Open</div>
            </div>
          ))}
        </div>
      </Window>

      {/* APPS */}
      <Winamp isOpen={windows.winamp.open} isMinimized={windows.winamp.minimized} onClose={() => closeWindow('winamp')} onMinimize={() => minimizeWindow('winamp')} zIndex={zIndices.winamp} onFocus={() => bringToFront('winamp')} x={400} y={100} />
      <Notepad isOpen={windows.notepad.open} isMinimized={windows.notepad.minimized} onClose={() => closeWindow('notepad')} onMinimize={() => minimizeWindow('notepad')} zIndex={zIndices.notepad} onFocus={() => bringToFront('notepad')} x={200} y={200} />
      <Explorer url={windows.explorer.url} isOpen={windows.explorer.open} isMinimized={windows.explorer.minimized} onClose={() => closeWindow('explorer')} onMinimize={() => minimizeWindow('explorer')} zIndex={zIndices.explorer} onFocus={() => bringToFront('explorer')} x={100} y={50} />
      <Terminal isOpen={windows.terminal.open} isMinimized={windows.terminal.minimized} onClose={() => closeWindow('terminal')} onMinimize={() => minimizeWindow('terminal')} zIndex={zIndices.terminal} onFocus={() => bringToFront('terminal')} x={150} y={150} />
      <ControlPanel setBg={handleBgChange} isOpen={windows.controlPanel.open} isMinimized={windows.controlPanel.minimized} onClose={() => closeWindow('controlPanel')} onMinimize={() => minimizeWindow('controlPanel')} zIndex={zIndices.controlPanel} onFocus={() => bringToFront('controlPanel')} x={250} y={150} />
      <CalendarApp isOpen={windows.calendar.open} isMinimized={windows.calendar.minimized} onClose={() => closeWindow('calendar')} onMinimize={() => minimizeWindow('calendar')} zIndex={zIndices.calendar} onFocus={() => bringToFront('calendar')} x={500} y={200} />

      <div className="taskbar-container" onClick={(e) => { if(e.clientX > window.innerWidth - 100) openWindow('calendar'); }}>
        <Taskbar openWindows={Object.keys(windows).filter(k => windows[k].open)} onRestore={(k) => openWindow(k)} />
      </div>
    </div>
  );
};

export default Desktop;