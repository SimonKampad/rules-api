const express = require("express")
const cors = require("cors")

const baseRules = require("./baseRules.json")
const stressCrops = require("./stressCrops.json")

const app = express()

app.use(cors())
app.use(express.json())

/* ======================
   Get Base Rules
====================== */

app.get("/api/rules",(req,res)=>{
res.json(baseRules)
})

/* ======================
   Get Stress Crops
====================== */

app.get("/api/stress-crops",(req,res)=>{
res.json(stressCrops)
})

/* ======================
   Ping Route
====================== */

app.get("/ping",(req,res)=>{
res.send("Rules API Alive")
})

const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
console.log("Rules API running on port " + PORT)
})