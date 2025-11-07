import express from "express"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:3000',
    ],
    credentials: true
}))


app.get("/", (req, res) => {
    res.send("API IS RUNNING...")
})


app.get("/api/blog", (req, res) => {
    res.json({
        msg: "Welcome to backend server..."
    })
})


const PORT = 4000

app.listen(PORT, () => {
    console.log("SERVER IS RUNNING AT : " + PORT)
})