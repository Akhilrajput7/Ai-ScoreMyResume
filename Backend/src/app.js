const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")
const path = require("path")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.FRONTEND_URL || true,
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})

const frontendDist = path.resolve(__dirname, "../../Frontend/dist")
app.use(express.static(frontendDist))

app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api/")) {
        return next()
    }

    return res.sendFile(path.join(frontendDist, "index.html"), (err) => {
        if (err) next(err)
    })
})



module.exports = app