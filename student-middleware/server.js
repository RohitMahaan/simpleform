process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"; // Allow self-signed HTTPS certs for local .NET API

const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Change this if your .NET API runs on a different port or URL
const DOTNET_API =  "https://localhost:7135/api/student";

// Helper for detailed error logging
function logError(action, err) {
  console.error(`${action} failed:`, err.response?.data || err.message || err);
}

// GET all students
app.get("/student", async (req, res) => {
  try {
    const response = await axios.get(DOTNET_API);
    res.json(response.data);
  } catch (err) {
    logError("GET /student", err);
    res.status(err.response?.status || 500).send(err.response?.data || "Server Error");
  }
});

// GET student by ID
app.get("/student/:id", async (req, res) => {
  try {
    const response = await axios.get(`${DOTNET_API}/${req.params.id}`);
    res.json(response.data);
  } catch (err) {
    logError(`GET /student/${req.params.id}`, err);
    res.status(err.response?.status || 500).send(err.response?.data || "Server Error");
  }
});

// POST new student
app.post("/student", async (req, res) => {
  try {
    // Ensure id=0 for insert
    const payload = { ...req.body, id: 0 };
    const response = await axios.post(DOTNET_API, payload);
    res.json(response.data);
  } catch (err) {
    logError("POST /student", err);
    res.status(err.response?.status || 500).send(err.response?.data || "Server Error");
  }
});

// PUT update student
app.put("/student/:id", async (req, res) => {
  try {
    await axios.put(`${DOTNET_API}/${req.params.id}`, req.body);
    res.send("Updated");
  } catch (err) {
    logError(`PUT /student/${req.params.id}`, err);
    res.status(err.response?.status || 500).send(err.response?.data || "Server Error");
  }
});

// DELETE student
app.delete("/student/:id", async (req, res) => {
  try {
    await axios.delete(`${DOTNET_API}/${req.params.id}`);
    res.send("Deleted");
  } catch (err) {
    logError(`DELETE /student/${req.params.id}`, err);
    res.status(err.response?.status || 500).send(err.response?.data || "Server Error");
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Node middleware running at http://localhost:${port}`));
