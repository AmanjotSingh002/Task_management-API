const express = require('express');
const pool = require('./config/db');
const cors = require('cors')
const errorHandling = require('./middlewares/errorhandler.js')
const userRoutes = require('./routes/userroutes.js');
const { configDotenv } = require('dotenv');
const createUserTable = require('./data/createUserTable.js');

const app = express();

//Middlewares
app.use(express.json());
app.use(cors())


//Routes
app.use("/api",userRoutes)

//Error handling middleware 
app.use(errorHandling)

// create table before starting server
createUserTable();
//Testing
app.get('/', (req, res) => {
    res.send('Server is running');
});
pool.query('SELECT NOW()')
    .then(() => {
        console.log('PostgreSQL connected successfully');
    })
    .catch((err) => {
        console.error('Database connection error:', err.message);
    });

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});