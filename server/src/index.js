import express from 'express'
import { Server } from 'socket.io'
import { createServer } from 'http'
import cors from 'cors'
const app = express()
const PORT = 3000
const server = createServer(app)

const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST'],
        credentials: true
    }
});

app.use(cors)

app.get('/', (req, res) => {
    res.send('API is runnign')
})

io.on("connection", (socket) => {
    console.log("User Connected")
    console.log("Id ", socket.id)
}) 


server.listen(PORT, () => {
    console.log(`Server running on port # ${PORT}`)
}) 