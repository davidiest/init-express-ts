import express from "express";

import { router } from "./routes.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

app.use("/api", router);

app.listen(PORT, () => {
  console.log(`API Listening on PORT:${PORT}`);
});
