import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    aadhaarNumber: "",
    address: "",
    pincode: ""
  });

  const [records, setRecords] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("aadhaarRecords");
    if (saved) setRecords(JSON.parse(saved));
  }, []);

  const uploadFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/extract", formData);
      setForm(res.data);
    } catch (err) {
      alert("OCR extraction failed");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.aadhaarNumber) {
      alert("Invalid Aadhaar data");
      return;
    }

    const updated = [...records, form];
    setRecords(updated);
    localStorage.setItem("aadhaarRecords", JSON.stringify(updated));

    alert("Saved successfully");

    setForm({
      name: "",
      dob: "",
      gender: "",
      aadhaarNumber: "",
      address: "",
      pincode: ""
    });
  };

  /* ================= STYLES ================= */

  const layout = {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Inter, Arial"
  };

  const sidebar = {
    width: 240,
    background: "#111827",
    color: "#fff",
    padding: "30px 20px"
  };

  const sidebarTitle = {
    fontSize: 20,
    fontWeight: 600,
    marginBottom: 30
  };

  const navItem = {
    padding: "12px 14px",
    borderRadius: 8,
    cursor: "pointer",
    marginBottom: 8,
    background: "#1f2937"
  };

  const page = {
    flex: 1,
    background: "#f4f6f8",
    padding: "40px 20px"
  };

  const card = {
    maxWidth: 1100,
    margin: "auto",
    background: "#ffffff",
    borderRadius: 14,
    padding: 30,
    boxShadow: "0 15px 40px rgba(0,0,0,0.08)"
  };

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: 15
  };

  const input = {
    padding: 12,
    borderRadius: 8,
    border: "1px solid #d1d5db",
    background: "#f9fafb"
  };

  const submitBtn = {
    marginTop: 20,
    padding: "12px 22px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    cursor: "pointer"
  };

  const table = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 25
  };

  const th = {
    background: "#4f46e5",
    color: "#fff",
    padding: 12,
    textAlign: "left"
  };

  const td = {
    padding: 12,
    borderBottom: "1px solid #e5e7eb"
  };

  /* ================= UI ================= */

  return (
    <div style={layout}>
      {/* SIDEBAR */}
      <aside style={sidebar}>
        <div style={sidebarTitle}>OCR Dashboard</div>
        <div style={navItem}>📄 Aadhaar OCR</div>
        <div style={navItem}>📊 History</div>
        <div style={navItem}>⚙ Settings</div>
      </aside>

      {/* MAIN PAGE */}
      <main style={page}>
        <div style={card}>
          <h2>Aadhaar OCR & Data Extraction</h2>
          <p style={{ color: "#6b7280" }}>
            Automated Aadhaar data extraction using OCR
          </p>

          {/* UPLOAD */}
          <div style={{ margin: "25px 0" }}>
            <input type="file" onChange={uploadFile} />
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit}>
            <div style={grid}>
              <input style={input} value={form.name} placeholder="Name" readOnly />
              <input style={input} value={form.dob} placeholder="DOB" readOnly />
              <input style={input} value={form.gender} placeholder="Gender" readOnly />
              <input style={input} value={form.aadhaarNumber} placeholder="Aadhaar" readOnly />
              <input style={input} value={form.pincode} placeholder="Pincode" readOnly />
              <input
                style={{ ...input, gridColumn: "1 / -1" }}
                value={form.address}
                placeholder="Address"
                readOnly
              />
            </div>

            <button type="submit" style={submitBtn}>
              Submit Aadhaar Data
            </button>
          </form>

          {/* TABLE */}
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Name</th>
                <th style={th}>DOB</th>
                <th style={th}>Gender</th>
                <th style={th}>Aadhaar</th>
                <th style={th}>Pincode</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r, i) => (
                <tr key={i}>
                  <td style={td}>{r.name}</td>
                  <td style={td}>{r.dob}</td>
                  <td style={td}>{r.gender}</td>
                  <td style={td}>{r.aadhaarNumber}</td>
                  <td style={td}>{r.pincode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default App;
