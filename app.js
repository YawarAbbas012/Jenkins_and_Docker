const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("CI/CD Pipeline with Docker is Working q!");
});

app.listen(3000, () => {
    console.log("App running on port 3000");
});
