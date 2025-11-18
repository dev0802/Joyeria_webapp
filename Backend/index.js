const express = require('express');
const cors = require('cors');
const app = express();
const {rings_db, necklaces_db, earrings_db} = require('./databasepg'); // Use one variable for DB connection

app.use(cors());
app.use(express.json());

// Routes

// GET all rings
app.get("/rings", async (req, res) => {  
    try {
        const allRings = await rings_db.query("SELECT * FROM rings");
        res.json(allRings.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// GET all necklaces
app.get("/necklaces", async (req, res) => {  
    try {
        const allnecklaces = await necklaces_db.query("SELECT * FROM necklaces");
        res.json(allnecklaces.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// GET all earrings
app.get("/earrings", async (req, res) => {  
    try {
        const allearrings = await earrings_db.query("SELECT * FROM earrings");
        res.json(allearrings.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

app.listen(5000, () => {
    console.log("Server has started on port 5000");
});