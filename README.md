Virtual Closet :>
A full-stack (somehow) outfit-styling and dress-up webapp, it uses SQL, Javascript, HTML and CSS. You can mix and match tops, bottoms, shoes and accessories on a mannequin, filter items by search or tag and earn coins from the Judge my fit scorer and buy new pieces based on what you score :D.

FEATURES:
-Mannequin dressing: click any item to try it on and if you like it (and are financially capable to get it) then buy it!
-Search and Tag filtering: Even though limited items, you can filter clothes by name or tag buttons!
-Coin Shop: You start with 500 coins so you can buy things and save the inventory in MySQL.
-Fit judge & rewards: scores your outfit out of 100 based off of color harmony and style, scoring over 80 gives u 50 coins :>. NO OUTFIT REPETITIONS.
-Save and reload outfits: you can name and save the fits you made if you like them (AFTER theyre judged) then put them back on :>

Tech stack:
HTML CSS Javascript
Node.js Express
MySQL ('mysql2/promise')

![alt text](<Screenshot 2026-12-27 205631.png>)
![alt text](<Screenshot 2026-12-27 205642.png>)
![alt text](<Screenshot 2026-12-27 205654.png>)

SETUP AND RUNNING LOCALLY!!!!!

1. WHAT YOU NEED:
Node.js installed
MySQL server installed and RUNNING on port 3306

2. Import the database
1. Start your MySQL server
2. Open 'closet/database.sql' in your MySQL client and run it to create the 'closet' database, tables, starter items, and player account.

3. Install dependencies
Open a terminal inside the 'closet-project' folder and run:
npm install