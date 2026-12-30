import express from "express";

const app = express();
const PORT = 4000;

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "centerflow-api" });
});

app.listen(PORT, () => {
    console.log(`CenterFlow API listening on http://localhost:${PORT}`);
});
