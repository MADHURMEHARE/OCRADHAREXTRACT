import express from "express";
import multer from "multer";
import Tesseract from "tesseract.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/extract", upload.single("file"), async (req, res) => {
  console.log("API HIT");

  try {
    // ✅ check file
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    console.log("FILE RECEIVED:", req.file.originalname);

    const result = await Tesseract.recognize(req.file.path, "eng");

    const text = result.data.text;

    // ✅ VERY IMPORTANT: log OCR output
    console.log("OCR TEXT ↓↓↓");
    console.log(text);

    // ✅ flexible extraction
   const data = {
  name:
    text.match(/name[:\-]?\s*([A-Za-z ]+)/i)?.[1]?.trim() || "",
    // required,
  dob:
    text.match(/(dob|date of birth)[:\-]?\s*([\d\/\-]+)/i)?.[2]?.trim() || "",

  gender:
    text.match(/\b(male|female|other)\b/i)?.[1] || "",

  aadhaarNumber:
    text.match(/\b\d{4}\s\d{4}\s\d{4}\b/)?.[0] || "",

  address:
    text.match(/address[:\-]?\s*([\s\S]*?)\n\d{6}/i)?.[1]?.trim() || "",

  pincode:
    text.match(/\b\d{6}\b/)?.[0] || ""
};

    res.json(data);

  } catch (err) {
    console.error("OCR ERROR:", err);
    res.status(500).json({ error: "Extraction failed" });
  }
});

app.listen(5000, () =>
  console.log("Backend running on http://localhost:5000")
);
