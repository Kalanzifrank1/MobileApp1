
import express from "express";

import path from "path"
import { ENV } from "./config/env";
import { connectDB } from "./config/db";
import {clerkMiddleware} from '@clerk/express'

import { serve } from "inngest/express"
import {functions, inngest} from "./config/inngest"

const app = express();

const __dirname = path.resolve()

app.use(clerkMiddleware())

app.use("/api/inngest", serve({ client: inngest, functions}))

app.get("/api/health", (req, res) => {
    res.status(200).json({message: "sucess"})
})

if(ENV.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../Admin/dist ")))

    app.get("/{*any}", (req, res) => {
        res.sendFile(path.join(__dirname, "../Admin", "dist", "index.html"))
    })
}

const startServer = async() => {
    await connectDB()
    app.listen(ENV.PORT, () => {
    console.log("server is up")
})
}

startServer()