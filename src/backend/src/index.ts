import express from "express";

const app = express();
const port = Number(process.env.PORT) || 8000;

app.get("/", (_req, res) => {
  res.send("Server is running now");
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
