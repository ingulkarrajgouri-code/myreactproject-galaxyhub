import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SolarSystem from "./pages/SolarSystem";
import Galaxies from "./pages/Galaxies";
import StarsNebulae from "./pages/StarsNebulae";
import BlackHoles from "./pages/BlackHoles";
import Universe from "./pages/Universe";
import Phenomena from "./pages/Phenomena";
import Gallery from "./pages/Gallery";
import Team from "./pages/Team";
import { initialTeam } from "./data/teamData";
function AppLayout() {
  const [open, setOpen] = useState(false);
  const [members, setMembers] = useState(() => {
    try {
      const saved = localStorage.getItem("orbitx-team");
      return saved ? JSON.parse(saved) : initialTeam;
    } catch {
      return initialTeam;
    }
  });
  useEffect(() => {
    localStorage.setItem("GalaxyHub-team", JSON.stringify(members));
  }, [members]);
  return (
    <div className="app-layout">
      <Sidebar open={open} setOpen={setOpen}/>
      <main className="main-content">
        <Navbar setOpen={setOpen}/>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/solar-system" element={<SolarSystem/>}/>
          <Route path="/galaxies" element={<Galaxies/>}/>
          <Route path="/stars-nebulae" element={<StarsNebulae/>}/>
          <Route path="/black-holes" element={<BlackHoles/>}/>
          <Route path="/universe" element={<Universe/>}/>
          <Route path="/phenomena" element={<Phenomena/>}/>
          <Route path="/gallery" element={<Gallery/>}/>
          <Route path="/team" element={ <Team members={members} setMembers={setMembers}/> }/>
          <Route path="*" element={ <div className="page-content"> <h1>404 - Page Not Found</h1> </div>}/>
        </Routes>
        <Footer/>
      </main>
    </div>
  );
}
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppLayout/>
    </BrowserRouter>
  );
}