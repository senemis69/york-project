import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = "EWhZ0uhX48f94ef024efdd6fKTbco67d";

const BASE_URL = "https://rajaongkir.komerce.id/api/v1";

app.get("/", (req, res) => {
  res.send("API ONGKIR HIDUP 🚀");
});

app.get("/api/province", async (req, res) => {
  try {
    const response = await fetch(`${BASE_URL}/destination/province`, {
      headers: {
        "x-api-key": API_KEY
      }
    });

    const data = await response.json();
    console.log("PROVINCE:", data);

    if (!data?.data) {
      return res.status(500).json(data);
    }

    const result = data.data.map(p => ({
      id: p.id,
      name: p.name
    }));

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gagal ambil province" });
  }
});

// ================= CITY =================
app.get("/api/city/:provinceId", async (req, res) => {
  try {
    const response = await fetch(
      `${BASE_URL}/destination/city/${req.params.provinceId}`,
      {
        headers: {
          "x-api-key": API_KEY
        }
      }
    );

    const data = await response.json();

    const result = data.data.map(c => ({
      id: c.id,
      name: c.name
    }));

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Gagal ambil city" });
  }
});

// ================= DISTRICT =================
app.get("/api/district/:cityId", (req, res) => {
  res.json([
    { id: req.params.cityId, name: "Kecamatan Default" }
  ]);
});

// ================= ONGKIR =================
app.post("/api/ongkir", async (req, res) => {
  try {
    const { destination, weight, courier } = req.body;

    const response = await fetch(`${BASE_URL}/calculate/domestic-cost`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY
      },
      body: JSON.stringify({
        origin: "501", // ganti kota asal kamu
        destination,
        weight,
        courier
      })
    });

    const data = await response.json();
    console.log("ONGKIR:", data);

    const cost = data?.data?.[0]?.costs?.[0]?.cost || 0;

    res.json({ cost });

  } catch (err) {
    console.error(err);
    res.json({ cost: 0 });
  }
});

// ================= START =================
app.listen(4000, () => {
  console.log("🔥 API jalan di http://localhost:4000");
});

