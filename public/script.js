let items = [];
let owned = [];
let outfits = [];
let worn = {};
let score = null;
let selectedTag="all";
const slots = ["top", "bottom", "shoes", "accessory"];
const search = document.getElementById("search");
const message = document.getElementById("message");
async function load(){
    const response = await fetch("/data");
    const data= await response.json();
    items = data.items;
    owned = data.owned;
    outfits = data.outfits;
    document.getElementById("coins").textContent = data.user.coins;
    showShop();
}

function wear(item){
    worn[item.category] = item;
    score=null;
    const img = document.getElementById(item.category);
    img.src = item.image_url;
    img.alt = item.name;
    img.style.display = "block";
}

function showShop() {
    const shop= document.getElementById("shop");
    shop.innerHTML = "";
    const text = search.value.toLowerCase();

    for(let i=0; i<items.length; i++){
        const item = items[i];
        if(!item.name.toLowerCase().includes(text)){
            continue;
        }
        const card =document.createElement("div");
        card.className= "card";
        const picture =document.createElement("button");
        picture.className= "picture";
        const img = document.createElement("img");
    }

}