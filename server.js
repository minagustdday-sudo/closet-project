const express = require("express");
const mysql = require("mysql2/promise");
const app= express();
app.use(express.json());
app.use(express.static("public"));
const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password:"YOUR_PASSWORD",
    database: "closet"
});

app.get("/data", async function(req,res){
const userResult = await db.query("SELECT * FROM users WHERE user_id = 1");
const itemsResult = await db.query("SELECT * FROM items");
const ownedResult= await db.query("SELECT item_id FROM user_items WHERE user_id = 1");
const outfitResult = await db.query("SELECT * o.outfit_id, o.outfit_name, o.score, i.item_id, i.category FROM outfits o JOIN items i ON i.item_id IN (o.top_id, o.bottom_id, o.shoes_id, o.accessory_id) WHERE o.user_id = 1");
const ownedIds = [];
const ownedRows = ownedResult[0];
for(let i = 0; i<ownedRows.length;i++){
    ownedIds.push(ownedRows[i].item_id);
}

res.json({
    user: userResult[0][0],
    items: itemsResult[0],
    owned: ownedIds,
    outfits: outfitsResult[0]
});
});

app.listen(3000, function() {
    console.log("Open http://localhost:3000 in your browser");
});