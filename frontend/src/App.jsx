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

  // 🔹 Load saved records
  useEffect(() => {
    const saved = localStorage.getItem("aadhaarRecords");
    if (saved) setRecords(JSON.parse(saved));
  }, []);

  // 🔹 Upload & OCR extract
  const uploadFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post(
      "http://localhost:5000/extract",
      formData
    );

    // 🔥 auto-fill form
    setForm(res.data);

    // 🔥 auto-save to table
    const updated = [...records, res.data];
    setRecords(updated);
    localStorage.setItem("aadhaarRecords", JSON.stringify(updated));
  };

  /* 🔹 STYLES */
  const page = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef2f3, #d9e4f5)",
    padding: 30,
    fontFamily: "Segoe UI, Arial"
  };

  const card = {
    maxWidth: 1000,
    margin: "auto",
    background: "#fff",
    borderRadius: 12,
    padding: 25,
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
  };

  const input = {
    width: "100%",
    padding: 10,
    marginBottom: 12,
    borderRadius: 6,
    border: "1px solid #ccc"
  };

  const table = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 25
  };

  const th = {
    background: "#4f46e5",
    color: "#fff",
    padding: 10
  };

  const td = {
    padding: 10,
    borderBottom: "1px solid #ddd"
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={{ textAlign: "center" }}>🪪 Aadhaar OCR Extraction</h2>

        {/* Upload */}
        <input type="file" onChange={uploadFile} />

        <hr style={{ margin: "25px 0" }} />

        {/* Auto-filled Form */}
        <input style={input} placeholder="Name" value={form.name} readOnly />
        <input style={input} placeholder="DOB" value={form.dob} readOnly />
        <input style={input} placeholder="Gender" value={form.gender} readOnly />
        <input
          style={input}
          placeholder="Aadhaar Number"
          value={form.aadhaarNumber}
          readOnly
        />
        <input
          style={input}
          placeholder="Address"
          value={form.address}
          readOnly
        />
        <input
          style={input}
          placeholder="Pincode"
          value={form.pincode}
          readOnly
        />

        <hr style={{ margin: "30px 0" }} />

        {/* Table */}
        <h3>Extracted Records</h3>

        <table style={table}>
          <thead>
            <tr>
              <th style={th}>Name</th>
              <th style={th}>DOB</th>
              <th style={th}>Gender</th>
              <th style={th}>Aadhaar</th>
              <th style={th}>Aaddress</th>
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
                <td style={td}>{r.address}</td>
                <td style={td}>{r.pincode}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
