import { Menu, Search, Sparkles } from "lucide-react";
export default function Navbar({ setOpen }) {
  return (
    <header className="navbar-top">
      <button className="menu-btn" onClick={() => setOpen(true)}>
        <Menu/>
      </button>
      <div className="navbar-right"><Sparkles size={30}/></div>
      <div className="navbar-right"><h4><span>Space Knowledge Hub</span></h4></div>
      <div className="navbar-right"><Sparkles size={30}/></div>
    </header>
  );
}