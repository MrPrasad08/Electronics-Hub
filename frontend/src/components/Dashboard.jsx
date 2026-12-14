import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import api, { endpoints } from "../api";
export default function Dashboard() {
  const [data, setData] = useState({
      electronics: [],
      brands: [],
      categories: []
    }),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all(Object.entries(endpoints).map(async ([k, v]) => {
      try {
        return [k, (await api.get(v.list)).data || []];
      } catch {
        return [k, []];
      }
    })).then(x => setData(Object.fromEntries(x))).finally(() => setLoading(false));
  }, []);
  const cards = [["Total electronics", data.electronics.length, "▣", "blue"], ["Registered brands", data.brands.length, "◇", "violet"], ["Product models", data.categories.length, "▦", "orange"]];
  return <><div className="pageHead"><div><span className="eyebrow">OVERVIEW</span><h1>Good morning, Admin <span className="wave">✦</span></h1><p>Here’s what’s happening with your electronics store today.</p></div><div className="datePill">◷ &nbsp; Admin workspace</div></div><section className="heroBanner"><div><span className="heroTag">YOUR STORE, AT A GLANCE</span><h2>Everything in control.<br /><em>Every detail in view.</em></h2><p>Keep your catalog organized and your business moving forward.</p></div><div className="heroGraphic"><div className="device deviceBack">▣</div><div className="device deviceFront">✧</div><div className="graphicRing" /></div><div className="bannerGlow" /></section><div className="sectionHead"><div><h3>Store overview</h3><p>Your inventory at a glance</p></div><span className="liveLabel"><i /> LIVE DATA</span></div><div className="statGrid">{cards.map(([label, value, ic, color]) => <div className="statCard" key={label}><div className={`statIcon ${color}`}>{ic}</div><span>{label}</span><strong>{loading ? "—" : value}</strong><small><i /> Synced with database</small></div>)}</div><div className="bottomGrid"><div className="panel"><div className="panelHead"><div><h3>Quick actions</h3><p>Jump into your daily workflow</p></div><span className="spark">✦</span></div><div className="quickGrid"><NavLink to="/electronics" className="quickItem"><span className="quickIcon blue">＋</span><div><b>Add electronics</b><small>Create a new product type</small></div><span className="arrow">↗</span></NavLink><NavLink to="/brands" className="quickItem"><span className="quickIcon violet">＋</span><div><b>Add a brand</b><small>Expand your brand catalog</small></div><span className="arrow">↗</span></NavLink><NavLink to="/categories" className="quickItem"><span className="quickIcon orange">＋</span><div><b>Add a model</b><small>Organize product models</small></div><span className="arrow">↗</span></NavLink></div></div><div className="panel notePanel"><div className="noteIcon">✧</div><span className="eyebrow">A LITTLE TIP</span><h3>Stay organized,<br />stay ahead.</h3><p>Keep electronics, brands and models up to date for a cleaner catalog and smoother operations.</p><div className="noteLine" /></div></div></>;
}
