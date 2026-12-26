import { NavLink } from "react-router-dom";
import { Orbit, House, Globe, Sparkles, Star, CircleDot, Infinity, Zap, Image, Users, X
} from "lucide-react";
const links = [
  {name:"Home", path:"/"},
  {name:"Solar System", path:"/solar-system"},
  {name:"Galaxies", path:"/galaxies"},
  {name:"Stars & Nebulae", path:"/stars-nebulae"},
  {name:"Black Holes", path:"/black-holes"},
  {name:"Universe", path:"/universe"},
  {name:"Space Phenomena", path:"/phenomena"},
  {name:"Astronomy Gallery", path:"/gallery"},
  {name:"Our Team", path:"/team"}
];
export default function Sidebar({ open, setOpen }) {
  return (
    <>
      {open && (<div className="overlay" onClick={() => setOpen(false)} />)}
      <aside className={`sidebar ${open ? "show-sidebar" : ""}`}>
        <div className="brand">
          <h3>Galaxy<span>Hub</span></h3>
          <button className="close-sidebar" onClick={() => setOpen(false)}></button>
        </div>
         <p className="nav-label">EXPLORE SPACE</p>
        <nav>
          {links.map(({ name, path }) => (
            <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              <span>{name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}