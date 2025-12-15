import React, { useState, useRef, useEffect } from 'react';
import Window from '../OS/Window';
import { useAudio } from '../../hooks/useAudio';
import { supabase } from '../../lib/supabaseClient';

const Terminal = ({ onClose, ...props }) => {
  const [history, setHistory] = useState([
    'Microsoft(R) Windows 98',
    '   (C)Copyright Microsoft Corp 1981-1998.',
    ''
  ]);
  const [input, setInput] = useState('');

  const containerRef = useRef(null);
  const { play } = useAudio();

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);
  
  const executeCmd = async (cmd) => {
    const lower = cmd.toLowerCase();
    let output = [];

    switch (lower) {
      case "help":
        output = [
          "COMMANDS:",
          " help       - show commands",
          " dir        - list projects",
          " cls        - clear screen",
          " date       - show date",
          " about      - about me",
          " skills     - list skills",
          " contact    - contact info",
          " db <cmd>   - database query",
          " exit       - close terminal"
        ];
        break;

      case "dir":
        try {
          const { data: projects, error } = await supabase.from('projects').select('*');
          if (error) throw error;

          output = [
            " Volume in drive C has no label.",
            " Directory of C:\\Projects",
            ""
          ];

          if (projects && projects.length > 0) {
            projects.forEach(project => {
              output.push(` <DIR>   ${project.title || project.name || 'Unnamed Project'}`);
            });
            output.push(`         ${projects.length} File(s)`);
          } else {
            output.push("         (no projects found)");
          }
        } catch (err) {
          output = ["DB ERROR: Failed to fetch projects."];
        }
        break;

      case "about":
        try {
          const { data: aboutData, error } = await supabase.from('site_content').select('*').eq('section_name', 'about').single();
          if (error) throw error;

          output = [
            "ABOUT ME:"
          ];

          if (aboutData && aboutData.content) {
            // Split content by newlines and add each line
            const lines = aboutData.content.split('\n');
            lines.forEach(line => {
              output.push(` ${line.trim()}`);
            });
          } else {
            output.push(" (no about content found)");
          }
        } catch (err) {
          output = ["DB ERROR: Failed to fetch about content."];
        }
        break;

      case "skills":
        try {
          const { data: skills, error } = await supabase.from('skills').select('*');
          if (error) throw error;

          output = [
            "SKILLS:"
          ];

          if (skills && skills.length > 0) {
            skills.forEach(skill => {
              if (skill.name) {
                const level = skill.level ? ` (${skill.level})` : '';
                output.push(` ${skill.name}${level}`);
              }
            });
          } else {
            output.push(" (no skills found)");
          }
        } catch (err) {
          output = ["DB ERROR: Failed to fetch skills."];
        }
        break;

      case "contact":
        try {
          const { data: contacts, error } = await supabase.from('contacts').select('*');
          if (error) throw error;

          output = [
            "CONTACT:"
          ];

          if (contacts && contacts.length > 0) {
            contacts.forEach(contact => {
              if (contact.type && contact.value) {
                output.push(` ${contact.type}: ${contact.value}`);
              }
            });
            output.push(" Feel free to reach out!");
          } else {
            output.push(" (no contact info found)");
          }
        } catch (err) {
          output = ["DB ERROR: Failed to fetch contact info."];
        }
        break;

      case "date":
        output = [new Date().toString()];
        break;

      case "cls":
        setHistory([]);
        return;

      case "exit":
        onClose();
        return;

      default:
        if (lower.startsWith("db ")) {
          try {
            const dbCmd = cmd.slice(3).trim(); // Remove "db " prefix

            // Simple parser for basic queries like "select * from projects"
            const selectMatch = dbCmd.match(/^select\s+\*\s+from\s+(\w+)$/i);
            if (selectMatch) {
              const table = selectMatch[1];
              const { data, error } = await supabase.from(table).select('*');
              if (error) throw error;

              if (data && data.length > 0) {
                output = [`Query result (${data.length} rows):`];
                // Display first few rows as JSON strings
                data.slice(0, 5).forEach((row, i) => {
                  output.push(`  Row ${i + 1}: ${JSON.stringify(row)}`);
                });
                if (data.length > 5) {
                  output.push(`  ... and ${data.length - 5} more rows`);
                }
              } else {
                output = ["(no data)"];
              }
            } else {
              output = ["DB ERROR: Unsupported query. Try 'db select * from <table>'"];
            }
          } catch (err) {
            output = [`DB ERROR: ${err.message || 'Query failed'}`];
          }
        } else {
          output = [`'${cmd}' is not recognized as an internal or external command.`];
        }
    }

    setHistory(prev => [...prev, `C:\\WINDOWS> ${cmd}`, ...output, ""]);
  };

  const handleCommand = async (e) => {
    if (e.key === "Enter") {
      play("click");
      const cmd = input.trim();
      await executeCmd(cmd);
      setInput("");
    }
  };

  return (
    <Window {...props} title="MS-DOS Prompt" onClose={onClose}>
      <div
        ref={containerRef}
        style={{
          background: "black",
          color: "#c0c0c0",
          fontFamily: "Consolas, monospace",
          padding: "5px",
          height: "100%",
          overflowY: "auto",
          fontSize: "14px"
        }}
      >
        {history.map((line, i) => (
          <div key={i} style={{ minHeight: "18px" }}>
            {line}
          </div>
        ))}

        <div style={{ display: "flex" }}>
          <span>C:\\WINDOWS&gt;</span>

          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleCommand}
            style={{
              background: "transparent",
              border: "none",
              color: "white",
              outline: "none",
              flex: 1,
              marginLeft: "5px",
              fontFamily: "inherit"
            }}
          />
        </div>
      </div>
    </Window>
  );
};

export default Terminal;
