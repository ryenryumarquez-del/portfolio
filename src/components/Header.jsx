import logo from "../assets/windows-logo.png";

export default function Header() {
  return (
    <header style={headerStyle}>
      <img src={logo} alt="Windows Logo" style={logoStyle} />
      <span style={nameStyle}>Ryen Marquez</span>
    </header>
  );
}

const headerStyle = {
  display: "flex",
  alignItems: "center",
  padding: "5px 10px",
  backgroundColor: "#000080", 
  color: "white",
  fontFamily: "'Tahoma', sans-serif",
  fontWeight: "bold",
  fontSize: "16px",
  borderBottom: "2px solid #c0c0c0", 
  boxShadow: "inset -1px -1px 0 #ffffff, inset 1px 1px 0 #404040"
};

const logoStyle = {
  width: "24px",
  height: "24px",
  marginRight: "10px"
};

const nameStyle = {
  lineHeight: "24px"
};
