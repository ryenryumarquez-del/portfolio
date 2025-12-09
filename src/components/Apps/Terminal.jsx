import React, { useState, useRef, useEffect } from 'react';
import Window from '../OS/Window';
import { useAudio } from '../../hooks/useAudio';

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
          " contact    - contact info",
          " db <cmd>   - database query",
          " exit       - close terminal"
        ];
        break;

      case "dir":
        output = [
          " Volume in drive C has no label.",
          " Directory of C:\\Projects",
          "",
          " <DIR>   Project_Alpha",
          " <DIR>   Project_Beta",
          "         2 File(s)"
        ];
        break;

      case "about":
        output = [
          "ABOUT ME:",
          " I build retro interfaces & creative web apps.",
          " This portfolio simulates Windows 98 elements.",
          " More projects coming soon!"
        ];
        break;

      case "contact":
        output = [
          "CONTACT:",
          " Email: your@email.com",
          " GitHub: https://github.com/yourname",
          " Portfolio: https://yourwebsite.com",
          " Feel free to reach out!"
        ];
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
        if (lower.startsWith("db")) {
          try {
            const res = await fetch(`/api/terminal?cmd=${encodeURIComponent(cmd)}`);
            const data = await res.json();

            if (data.error) output = [`DB ERROR: ${data.error}`];
            else output = data.result || ["(no data)"];
          } catch (err) {
            output = ["DB ERROR: Failed to reach backend."];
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
