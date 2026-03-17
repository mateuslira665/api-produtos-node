const express = require("express");
const productsRoutes = require("./routes/products.routes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ mensagem: "API funcionando 🚀" });
});

app.use("/api/products", productsRoutes);

module.exports = app;