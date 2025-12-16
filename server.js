require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const ridesRoutes = require('./routes/rides');
const { initSockets } = require('./sockets');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Ride-hailing API'));

app.use('/api/auth', authRoutes);
app.use('/api/rides', ridesRoutes);

const server = http.createServer(app);
const io = require('socket.io')(server, { cors: { origin: '*' } });
global.io = io;
initSockets(io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server started on ${PORT}`));
