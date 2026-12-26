CREATE DATABASE closet;
USE closet;

CREATE TABLE users(
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50),
    coins INT DEFAULT 500,
);

CREATE TABLE items(
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50),
    category VARCHAR(20),
    style VARCHAR(20),
    color VARCHAR(20),
    price INT,
    image_url VARCHAR(255),
    tags VARCHAR(100)
);


CREATE TABLE user_items(
    user_id INT,
    item_id INT,
    PRIMARY KEY(user_id, item_id),
    FOREIGN KEY(user_id) REFERENCES users(user_id),
    FOREIGN KEY(item_id) REFERENCES items(item_id)
);


CREATE TABLE outfits(
outfit_id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT,
outfit_name VARCHAR(50),
top_id INT,
bottom_id INT,
shoes_id INT,
accessory_id INT,
score INT,
FOREIGN KEY(user_id) REFERENCES users(user_id),
FOREIGN KEY(top_id) REFERENCES items(item_id),
FOREIGN KEY(bottom_id) REFERENCES items(item_id),
FOREIGN KEY(shoes_id) REFERENCES items(item_id),
FOREIGN KEY(accessory_id) REFERENCES items(item_id)
);

INSERT INTO users(username) VALUES ('Player');

  INSERT INTO items(name, category, style, color, price, image_url, tags) VALUES
  ('Plain Tee', 'top', 'streetwear', 'white', 0, 'images/plain_tee.png', 'shirts,white top,top'),
  ('Scholar Shirt', 'top', 'dark_academia', 'brown', 90, 'images/scholar_shirt.png', 'shirts,brown top,top'),
  ('Ruffle Blouse', 'top', 'coquette', 'pink', 80, 'images/ruffle_blouse.png', 'shirts,pink top,top'),
  ('Retro Dress Top', 'top', 'retro', 'orange', 70, 'images/retro_dress_top.png', 'shirts,orange top,top'),
  ('Blue Jeans', 'bottom', 'retro', 'blue', 0, 'images/blue_jeans.png', 'pants,blue bottom,bottom'),
  ('Cargo Shorts','bottom','streetwear','black', 60, 'images/cargo_shorts.png', 'pants,black bottom,bottom'),
  ('Library trousers', 'bottom', 'dark_academia', 'brown', 100, 'images/library_trousers.png', 'pants,brown bottom,bottom'),
  ('Picnic Shorts', 'bottom', 'coquette', 'pink', 70, 'images/picnic_shorts.png', 'pants,pink bottom,bottom'),
  ('Oxford Shoes', 'shoes', 'dark_academia', 'brown', 0, 'images/oxford_shoes.png', 'shoes,brown shoes,shoes'),
  ('Sneakers', 'shoes', 'streetwear', 'white', 80, 'images/sneakers.png', 'shoes,white shoes, shoes'),
  ('Ballet Heels', 'shoes', 'coquette', 'pink', 90, 'images/ballet_heels.png', 'shoes,pink shoes,shoes'),
  ('Go-Go Boote', 'shoes', 'retro', 'orange', 90, 'images/go_go_boots.png', 'shoes,orange shoes, shoes'),
  ('Pink Bow', 'accessory', 'coquette', 'pink', 0, 'images/pink_bow.png', 'accessories,pink accessory,accessory'),
  ('Reading Glasses', 'accessory', 'dark_academia', 'black','50', 'images/reading_glasses.png','accessories,black accessory,accessory'),
  ('Street Cap','accessory','streetwear','black',40,'images/street_cap.png','accessories,black accessory,accessory'),
  ('Retro Shades','accessory','retro','orange',60,'images/retro_shades.png','accessories,orange accessory,accessory');

INSERT INTO user_items(user_id, item_id)
SELECT 1, item_id FROM items WHERE price = 0;