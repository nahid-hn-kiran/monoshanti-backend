import express, { Application } from "express";
const app: Application = express();
import cors from "cors";

// Parsers
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hola! Gracius.");
});

export default app;
