const express = require("express");
const cors = require("cors");

const atendenteRoutes = require("./src/routes/atendenteRoutes");

const app = express();
app.use(express.json());
app.use(cors());


app.use("/atendente", atendenteRoutes);

app.listen(3000, () => {
    console.log("Servidor Online");
});