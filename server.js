const express = require("express")
const app = express()

app.set("view engine", "ejs")

app.get("/", (req, res) => {
    console.log("get method")
    res.render("index", { text : "word" })
})

app.listen(3000)
