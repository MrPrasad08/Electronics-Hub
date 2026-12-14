import { useEffect, useMemo, useState } from "react";
import api, { endpoints } from "../api";
import configs from "../config/managerConfig";
export default function Manager({
  type
}) {
  const cfg = configs[type],
    ep = endpoints[type];
  const [rows, setRows] = useState([]),
    [form, setForm] = useState(cfg.initial),
    [editing, setEditing] = useState(null),
    [search, setSearch] = useState(""),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [error, setError] = useState("");
  const load = async () => {
    try {
      const r = await api.get(ep.list);
      setRows(Array.isArray(r.data) ? r.data : []);
      setError("");
    } catch (e) {
     setError("Could not connect to Spring Boot. Check that the backend is running on port 10000.");
    }
  };
  useEffect(() => {
    load();
  }, [type]);
  const filtered = useMemo(() => rows.filter(r => JSON.stringify(r).toLowerCase().includes(search.toLowerCase())), [rows, search]);
  const reset = () => {
    setForm(cfg.initial);
    setEditing(null);
  };
  const submit = async e => {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    setError("");
    try {
      let payload = {
        ...form
      };
      if (type === "brands") payload.electronics = {
        elcId: Number(form.electronicId)
      };
      if (type === "categories") {
        payload.elcBrand = {
          bId: Number(form.brandId)
        };
        payload.elc = {
          elcId: Number(form.electronicId)
        };
      }
      cfg.fields.filter(f => f[2] === "number").forEach(([k]) => {
        if (payload[k] !== "" && payload[k] !== undefined) payload[k] = Number(payload[k]);
      });
      delete payload.electronicId;
      delete payload.brandId;
      if (type === "brands" && form.electronicId) payload.electronics = {
        elcId: Number(form.electronicId)
      };
      if (type === "categories") {
        payload.elcBrand = {
          bId: Number(form.brandId)
        };
        payload.elc = {
          elcId: Number(form.electronicId)
        };
      }
      if (editing) await api.put(ep.update(editing), payload);else await api.post(ep.create, payload);
      setMessage(editing ? `${cfg.singular} updated successfully.` : `${cfg.singular} created successfully.`);
      reset();
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Save failed. Verify the backend and entered IDs.");
    } finally {
      setBusy(false);
    }
  };
  const edit = async row => {
    setEditing(row.elcId ?? row.bId ?? row.cId);
    let f = {
      ...cfg.initial,
      ...row
    };
    if (type === "brands") f.electronicId = row.electronics?.elcId ?? "";
    if (type === "categories") {
      f.brandId = row.elcBrand?.bId ?? "";
      f.electronicId = row.elc?.elcId ?? "";
    }
    setForm(f);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  const remove = async row => {
    const id = row.elcId ?? row.bId ?? row.cId;
    if (!window.confirm(`Delete this ${cfg.singular.toLowerCase()}?`)) return;
    try {
      await api.delete(ep.remove(id));
      setMessage("Record deleted successfully.");
      load();
    } catch (e) {
      setError("Delete failed. This record may be linked to another record.");
    }
  };
  return <><div className="pageHead"><div><span className="eyebrow">CATALOG MANAGEMENT</span><h1>{cfg.title}</h1><p>{cfg.desc}</p></div><div className="countPill"><b>{rows.length}</b> records</div></div><div className="managerGrid"><section className="panel formPanel"><div className="panelHead"><div><h3>{editing ? `Edit ${cfg.singular}` : `Add ${cfg.singular}`}</h3><p>{editing ? "Update the selected record" : "Fill in the details below to create a record"}</p></div><span className="formBadge">{editing ? "EDIT" : "NEW"}</span></div><form onSubmit={submit} className="dataForm">{cfg.fields.map(([key, label, kind]) => <div className="field" key={key}><label>{label}</label><input type={kind} min={kind === "number" ? 0 : undefined} value={form[key] ?? ""} onChange={e => setForm({
              ...form,
              [key]: e.target.value
            })} required placeholder={`Enter ${label.toLowerCase()}`} /></div>)}<div className="formActions"><button className="primary" disabled={busy}>{busy ? "Saving…" : editing ? "Save changes" : "Create record"} <span>↗</span></button>{editing && <button type="button" className="secondary" onClick={reset}>Cancel</button>}</div></form></section><section className="panel tablePanel"><div className="panelHead tableTitle"><div><h3>All {cfg.title}</h3><p>Browse and manage your records</p></div><span className="tableCount">{filtered.length} shown</span></div><div className="searchBox"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder={`Search ${cfg.title.toLowerCase()}...`} /><kbd>⌘ K</kbd></div>{message && <div className="success">{message}</div>}{error && <div className="error">{error}</div>}<div className="tableWrap"><table><thead><tr>{cfg.columns.map(c => <th key={c[0]}>{c[1]}</th>)}<th>Actions</th></tr></thead><tbody>{filtered.map((r, i) => <tr key={r.elcId ?? r.bId ?? r.cId ?? i}>{cfg.columns.map(([key]) => <td key={key}>{r[key] ?? (key === "electronicId" ? r.electronics?.elcId ?? r.elc?.elcId ?? "—" : key === "brandId" ? r.elcBrand?.bId ?? "—" : "—")}</td>)}<td><div className="rowActions"><button title="Edit" onClick={() => edit(r)}>✎</button><button title="Delete" className="deleteBtn" onClick={() => remove(r)}>⌫</button></div></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty"><span>▤</span><b>No records found</b><p>{rows.length ? "Try another search term." : "Create your first record using the form."}</p></div>}</div></section></div></>;
}
