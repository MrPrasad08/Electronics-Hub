import { useState } from "react";
import { NavLink } from "react-router-dom";
const Icon = ({
  children
}) => <span className="navIcon">{children}</span>;
export default function Shell({
  children,
  onLogout
}) {
  const [mobile, setMobile] = useState(false);
  const nav = [["/", "Overview", "◫"], ["/electronics", "Electronics", "▣"], ["/brands", "Brands", "◇"], ["/categories", "Categories", "▦"]];
  return <div className="appShell"><aside className={`sidebar ${mobile ? "open" : ""}`}><div className="sideBrand"><span className="brandMark">E</span><div><b>ELECTROHUB</b><small>ADMIN STUDIO</small></div><button className="mobileClose" onClick={() => setMobile(false)}>×</button></div><div className="sideLabel">WORKSPACE</div><nav>{nav.map(([to, label, ic]) => <NavLink key={to} to={to} end={to === "/"} onClick={() => setMobile(false)}><Icon>{ic}</Icon>{label}{to === "/" && <span className="navDot" />}</NavLink>)}</nav><div className="sideBottom"><div className="helpCard"><span>✦</span><b>Need a hand?</b><p>Manage your store with confidence.</p></div><button className="logout" onClick={onLogout}>↪ <span>Sign out</span></button><small className="version">ELECTROHUB ADMIN · v1.0</small></div></aside><main className="mainArea"><header className="topbar"><button className="hamburger" onClick={() => setMobile(!mobile)}>☰</button><div className="crumb">Workspace <span>/</span> <b>Admin portal</b></div><div className="topRight"><span className="status"><i /> System online</span><div className="avatar">A</div><div className="userMeta"><b>Administrator</b><small>Store manager</small></div></div></header><div className="pageContent">{children}</div></main></div>;
}
