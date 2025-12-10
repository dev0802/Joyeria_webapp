const express = require('express');
const cors = require('cors');
const app = express();
const {rings_db, necklaces_db, earrings_db, Cart} = require('./databasepg'); // Use one variable for DB connection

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

// GET Categories wise Items by item_num
app.get("/earrings/:item_num", async (req, res) => {
    try {
        const { item_num } = req.params;

        const result = await earrings_db.query(
            "SELECT * FROM earrings WHERE item_num = $1",
            [item_num]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Item not found" });
        }

        res.json(result.rows[0]);

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

app.get("/rings/:item_num", async (req, res) => {
    try {
        const { item_num } = req.params;

        const result = await rings_db.query(
            "SELECT * FROM rings WHERE item_num = $1",
            [item_num]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Item not found" });
        }

        res.json(result.rows[0]);

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

app.get("/necklaces/:item_num", async (req, res) => {
    try {
        const { item_num } = req.params;

        const result = await necklaces_db.query(
            "SELECT * FROM necklaces WHERE item_num = $1",
            [item_num]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Item not found" });
        }

        res.json(result.rows[0]);

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error");
    }
});

// GET items form cart

app.get("/Cart" ,async (req, res) => {
    try {
        const allcartitems = await Cart.query("SELECT * FROM cartitems");
        res.json(allcartitems.rows);
    } 
    catch (err) {
        console.error(err.message);
        res.status(500).send("Server not Found");
    }
});

// insert items in cart
app.post("/cart", async (req, res) => {
    try {
        const { item_num, prod_name, price, quantity, image_url } = req.body;

        const insertItem = await Cart.query(
            `INSERT INTO cartitems (item_num, prod_name, price, quantity, image_url)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [item_num, prod_name, price, quantity, image_url]
        );

        res.json(insertItem.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Error adding to cart");
    }
});

//update items quantity in cart
app.put("/cart/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;

        await Cart.query(
            "UPDATE cartitems SET quantity=$1 WHERE cart_id=$2",
            [quantity, id]
        );

        res.json({ msg: "Quantity updated" });
    } catch {
        res.status(500).send("Error updating cart");
    }
});

//remove items from cart
app.delete("/cart/:id", async (req, res) => {
    try {
        const { id } = req.params;

        await Cart.query("DELETE FROM cartitems WHERE id=$1", [id]);

        res.json({ msg: "Item removed from cart" });
    } catch {
        res.status(500).send("Error removing item");
    }
});


app.listen(5000, () => {
    console.log("Server has started on port 5000");
});