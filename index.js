const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <h1>🚀 DevOps Project Live</h1>
    <p>Hosted on AWS EC2</p>
    <p>Docker + Kubernetes + Ingress + HTTPS</p>
  `);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
