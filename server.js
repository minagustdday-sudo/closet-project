const rewarded = [];
const express = require("express");
const mysql = require("mysql2/promise");
const app= express();
app.use(express.json());
app.use(express.static("public"));
const db = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "1234",
    database: process.env.DB_NAME || "closet",
    ssl: {rejectUnauthorized: true},
    allowPublicKeyRetrieval:true
});
app.post("/login", async function(req,res){
    const name = req.body.username;
    const found= await db.query("SELECT * FROM users WHERE username = ?", [name]);
    if(found[0].length>0){
        res.json({user:found[0][0]});
        return;
    }
    const inserted= await db.query("INSERT INTO users(username) values (?)", [name]);
    const newId= inserted[0].insertId;
    await db.query("INSERT INTO user_items(user_id, item_id) SELECT ?, item_id FROM items WHERE price=0", [newId]);
    const newUser = await db.query("SELECT * FROM users WHERE user_id = ?", [newId]);
    res.json({user: newUser[0][0]});
});

app.get("/data", async function(req,res){
const userId= req.query.user_id || 1;
const userResult = await db.query("SELECT * FROM users WHERE user_id = ?", [userId]);
const itemsResult = await db.query("SELECT * FROM items");
const ownedResult= await db.query("SELECT item_id FROM user_items WHERE user_id = ?", [userId]);
const outfitResult = await db.query("SELECT o.outfit_id, o.outfit_name, o.score, i.item_id, i.category FROM outfits o JOIN items i ON i.item_id IN (o.top_id, o.bottom_id, o.shoes_id, o.accessory_id) WHERE o.user_id = ?", [userId]);
const ownedIds = [];
const ownedRows = ownedResult[0];
for(let i = 0; i<ownedRows.length;i++){
    ownedIds.push(ownedRows[i].item_id);
}

res.json({
    user: userResult[0][0],
    items: itemsResult[0],
    owned: ownedIds,
    outfits: outfitResult[0]
});
});

app.post("/buy", async function(req, res){
    const id=req.body.item_id;
    const userId=req.body.user_id || 1;
    const itemResult=await db.query("SELECT price FROM items WHERE item_id = ?", [id]);
    const ownedResult = await db.query("SELECT * FROM user_items WHERE user_id = ? AND item_id = ?", [userId, id]);
    if(itemResult[0].length === 0|| ownedResult[0].length > 0){
        res.json({message: "You can't buy thatttt"});
        return;
    }
    const price = itemResult[0][0].price;
    const updateResult=await db.query("UPDATE users SET coins = coins - ? WHERE user_id = ? AND coins >= ?",[price, userId, price]);
    if(updateResult[0].affectedRows===0){
        res.json({message: "not enough coins-y!"});
        return;
    }
    await db.query("INSERT INTO user_items (user_id, item_id) VALUES (?, ?)", [userId, id]);
    res.json({message: "Bought it!!!"});
});

app.post("/reward", async function(req,res){
    const userId= req.body.user_id || 1;
    const key = userId + "-" + req.body.combo;
    if(rewarded.includes(key)){
        res.json({message: "no bonus,you already wore this one"});
        return;
    }
    rewarded.push(key);
    await db.query("UPDATE users SET coins= coins + 50 WHERE user_id =?", [userId]);
    res.json({message: "+50 coins!"});
});

app.post("/save", async function(req,res){
    const o= req.body;
    const userId= o.user_id || 1;
    await db.query("INSERT INTO outfits(userId, outfit_name, top_id, bottom_id, shoes_id,accessory_id, score) VALUES (?, ?, ?, ?, ?, ?, ?)", [userId, o.name,o.top,o.bottom,o.shoes,o.accessory,o.score]);
    res.json({message: "outfit SAVED."});
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, function(){
    console.log("Server running on port "+ PORT);
});