let items = [];
let owned = [];
let outfits = [];
let worn = {};
let score = null;
let selectedTag="all";
let userId= localStorage.getItem("user_id") || 1;
const slots = ["top", "bottom", "shoes", "accessory"];
const search = document.getElementById("search");
const message = document.getElementById("message");
async function load(){
    const response = await fetch("/data?user_id="+userId);
    const data= await response.json();
    items = data.items;
    owned = data.owned;
    outfits = data.outfits;
    document.getElementById("coins").textContent = data.user.coins;
    showShop();
    showOutfits();
    function findItemById(id){
        for(let i=0;i<items.length;i++){
            if(items[i].item_id===id){
                return items[i];
            }
        }
        return null;
    }
  function showOutfits(){
    const list = document.getElementById("outfits");
    list.innerHTML="";
    const done=[];
    for(let i=0; i<outfits.length;i++){
        const row=outfits[i];
        if(done.includes(row.outfit_id)){
            continue;
        }
        done.push(row.outfit_id);
        const button =document.createElement("button");
        button.textContent = row.outfit_name + " (" + row.score + ")";
        button.onclick=function(){
            for(let j=0;j<outfits.length;j++){
                if(outfits[j].outfit_id===row.outfit_id){
                    const item= findItemById(outfits[j].item_id);
                    if(item){
                        wear(item);
                    }
                }
            }
            score=row.score;
        };
        list.appendChild(button);
    }
  }
    async function save(){
        if(!ready()){
            return;
        }
        if(score===null){
            message.textContent= "Judge your fit before saving!";
            return;
        }
        const nameInput=document.getElementById("outfitName").value;
        const resultText=await send("/save", {
            name: nameInput || "My Fit",
            top: worn.top.item_id,
            bottom: worn.bottom.item_id,
            shoes: worn.shoes.item_id,
            accessory: worn.accessory.item_id,
            score: score        
        });
        message.textContent=resultText;
    }
document.getElementById("save").onclick=save;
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
        if (selectedTag != "all"){
            const itemTags = item.tags.toLowerCase();
            if(!itemTags.includes(selectedTag)){
                continue;
            }
        }
        const card =document.createElement("div");
        card.className= "card";
        const picture =document.createElement("button");
        picture.className= "picture";
        const img = document.createElement("img");
        img.src = item.image_url;
        img.alt = item.name;
        picture.appendChild(img);
        picture.onclick = function (){
            wear(item);
        };
        card.appendChild(picture);
        card.appendChild(document.createElement("br"));
        card.append(item.name);
        card.appendChild(document.createElement("br"));

        if(owned.includes(item.item_id)){
            card.append("owned");
        }else{
            const buyButt = document.createElement("button");
            buyButt.textContent = "Buy " + item.price;
            buyButt.onclick = async function(){
                message.textContent= await send("/buy", {item_id: item.item_id});
            };
            card.appendChild(buyButt);
        }
        shop.appendChild(card);
    }
}
search.oninput = function(){
    showShop();
    const text = search.value.toLowerCase();
    for(let i=0; i<items.length;i++){
        if(items[i].name.toLowerCase()===text){
            wear(items[i]);
        }
    }
};
const tagButtons = document.getElementsByClassName("tagButt");
for(let i=0; i< tagButtons.length; i++){
    tagButtons[i].onclick = function(){
        selectedTag = this.getAttribute("data-tag");
        for(let j=0; j<tagButtons.length; j++){
            tagButtons[j].classList.remove("active");
        }
        this.classList.add("active");
        showShop();
    };
}

async function login(username){
    const response = await fetch("/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username: username})
    });
    const data= await response.json();
    userId = data.user.user_id;
    localStorage.setItem("user_id", userId);
    worn= {};
    score= null;
    await load();
}

load();

async function send(url, body) {
    const response = await fetch(url, {
        method:"POST",
        headers:{"Content-Type": "application/json"},
        body: JSON.stringify({...body, user_id: userId})
    });
    const data = await response.json();
    await load();
    return data.message;
}

function ready(){
    for(let i=0;i<slots.length;i++){
        const slot=slots[i];
        if(!worn[slot]){
            message.textContent = "you should dress it ALL up (all 4 slots)";
            return false;
        }
        if(!owned.includes(worn[slot].item_id)){
            message.textContent = "Buy " + worn[slot].name+ " first!";
            return false;
        }
    }
    return true;
}
async function judge(){
    if(!ready()){
        return;
    }
    const pieces=[];
    for(let i=0; i<slots.length; i++){
        pieces.push(worn[slots[i]]);
    }
    let same=0;
    for(let i=0;i<pieces.length;i++){
        let count=0;
        for(let j=0;j<pieces.length;j++){
            if(pieces[j].style === pieces[i].style){
                count++;
            }
        }
        if(count>same){
            same=count;
        }
    }
    const neutral = ["black", "white","brown"];
const bright= [];
for(let i=0; i<pieces.length;i++){
    const c=pieces[i].color;
    if(!neutral.includes(c) && !bright.includes(c)){
        bright.push(c);
    }
}
if(same===4){
    score=70;
}else if(same===3){
    score=50;
}else if(same===2){
    score=30;
}else{
    score=10;
}

if(bright.length<=1){
    score=score+30;
}else if(bright.length===2){
    score=score+15;
}
let text="";
if(score>=80){
    const ids=[];
    for(let i=0;i<pieces.length;i++){
        ids.push(pieces[i].item_id);
    }
    const combo=ids.join("-");
    text="another day another slay. you go diva! "+ await send("/reward", {combo: combo});
}else if(score>=50){
    text="cute, but you KNOW you can do better.";
}else{
    text= "Did you get dressed in the dark...during an earthquake..?";
}
message.textContent= "Score: "+score+ "/100. "+ text;
}
document.getElementById("judge").onclick=judge;