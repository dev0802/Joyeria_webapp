const {Pool} = require('pg');

const rings_db = new Pool({
    host:"localhost",
    user: "postgres",
    port: 5432,
    password: "0802",
    database: "rings"
});                                                             

const necklaces_db = new Pool({
    host:"localhost",
    user: "postgres",
    port: 5432,
    password: "0802",
    database: "necklaces_db"

});

const earrings_db = new Pool({
    host:"localhost",
    user: "postgres",
    port: 5432,
    password: "0802",
    database: "earrings_db"

});

const Cart = new Pool({
    host:"localhost",
    user: "postgres",
    port: 5432,
    password: "0802",
    database: "Cart"
});

module.exports = { rings_db, necklaces_db, earrings_db, Cart };

// rings.connect();
// necklaces_db.connect();
// earrings_db.connect();

// rings.query('Select * from rings', (err, res) => {
//     if(!err)
//     {
//         console.log(res.rows);
//     }
//     else{
//         console.log(err.message);
//     }
//     rings.end;
// })

// necklaces_db.query('Select * from necklaces', (err, res) => {
//     if(!err)
//     {
//         console.log(res.rows);
//     }
//     else{
//         console.log(err.message);
//     }
//     necklaces_db.end;
// })

// earrings_db.query('Select * from earrings', (err, res) => {
//     if(!err)
//     {
//         console.log(res.rows);
//     }
//     else{
//         console.log(err.message);
//     }
//     earrings_db.end;
// })