const elLists = document.getElementById("lists");
const elOpenMenu = document.getElementById("openMenu");
const elCloseMenu = document.getElementById("closeMenu");
// italian
const elItalianNumber = document.getElementById("italianNumber");
const elAddItalian = document.getElementById("addItalian");
const elRemoveItalian = document.getElementById("removeItalian");
const elItaliancost = document.getElementById("italianCost")
// veceia
const elveneciaNumber = document.getElementById("veneciaNumber");
const elAddvenecia = document.getElementById("addVenecia");
const elRemovevenecia = document.getElementById("removeVenecia");
const elveneciacost = document.getElementById("veneciaCost")
// meat
const elmeatNumber = document.getElementById("meatNumber");
const elAddmeat = document.getElementById("addMeat");
const elRemovemeat = document.getElementById("removeMeat");
const elmeatcost = document.getElementById("meatCost")
// cheese
const elcheeseNumber = document.getElementById("cheeseNumber");
const elAddcheese = document.getElementById("addCheese");
const elRemovecheese = document.getElementById("removeCheese");
const elcheesecost = document.getElementById("cheeseCost")
// Argentina
const elargentinaNumber = document.getElementById("argentinaNumber");
const elAddargentina = document.getElementById("addArgentina");
const elRemoveargentina = document.getElementById("removeArgentina");
const elargentinacost = document.getElementById("argentinaCost")
// gribnaya
const elgribnayaNumber = document.getElementById("gribnayaNumber");
const elAddgribnaya = document.getElementById("addGribnaya");
const elRemovegribnaya = document.getElementById("removeGribnaya");
const elgribnayacost = document.getElementById("gribnayaCost")
// tomato
const eltomatoNumber = document.getElementById("tomatoNumber");
const elAddtomato = document.getElementById("addTomato");
const elRemovetomato = document.getElementById("removeTomato");
const eltomatocost = document.getElementById("tomatoCost")
// Italian2
const elitalian2Number = document.getElementById("italian2Number");
const elAddItalian2= document.getElementById("addItalian2");
const elRemoveitalian2 = document.getElementById("removeItalian2");
const elitalian2cost = document.getElementById("italian2Cost")


// menu navbar
elOpenMenu.addEventListener("click", () => {
  elLists.classList.remove("-translate-y-[200px]");
});

elCloseMenu.addEventListener("click", () => {
  elLists.classList.add("-translate-y-[200px]");
});


function italian() {
  let price = 8.35;

  elItaliancost.innerText = price.toFixed(2);

  elAddItalian.addEventListener("click", () => {
    elItalianNumber.innerText = +elItalianNumber.innerText + 1;

    let newPrice = +elItaliancost.innerText + price;
    elItaliancost.innerText = newPrice.toFixed(2);
  });

  elRemoveItalian.addEventListener("click", () => {
    elItalianNumber.innerText = +elItalianNumber.innerText - 1;

    let newPrice = +elItaliancost.innerText - price;
    elItaliancost.innerText = newPrice.toFixed(2);
  });
 
}

italian();

function venecia() {
  let vprice = 7.35;

  elveneciacost.innerText = vprice.toFixed(2);

  elAddvenecia.addEventListener("click", () => {
    elveneciaNumber.innerText = +elveneciaNumber.innerText + 1;

    let vnewPrice = +elveneciacost.innerText + vprice;
    elveneciacost.innerText = vnewPrice.toFixed(2);
  });

  elRemovevenecia.addEventListener("click", () => {
    elveneciaNumber.innerText = +elveneciaNumber.innerText - 1;

    let vnewPrice = +elveneciacost.innerText - vprice;
    elveneciacost.innerText = vnewPrice.toFixed(2);
  });
 
}

venecia();
function meat() {
  let mprice = 9.35;

  elmeatcost.innerText = mprice.toFixed(2);

  elAddmeat.addEventListener("click", () => {
    elmeatNumber.innerText = +elmeatNumber.innerText + 1;

    let mnewPrice = +elmeatcost.innerText + mprice;
    elmeatcost.innerText = mnewPrice.toFixed(2);
  });

  elRemovemeat.addEventListener("click", () => {
    elmeatNumber.innerText = +elmeatNumber.innerText - 1;

    let vnewPrice = +elmeatcost.innerText - mprice;
    elmeatcost.innerText = vnewPrice.toFixed(2);
  });
 
}

meat();

function cheese() {
  let price = 8.35;

  elcheesecost.innerText = price.toFixed(2);

  elAddcheese.addEventListener("click", () => {
    elcheeseNumber.innerText = +elcheeseNumber.innerText + 1;

    let newPrice = +elcheesecost.innerText + price;
    elcheesecost.innerText = newPrice.toFixed(2);
  });

  elRemovecheese.addEventListener("click", () => {
    elcheeseNumber.innerText = +elcheeseNumber.innerText - 1;

    let newPrice = +elcheesecost.innerText - price;
    elcheesecost.innerText = newPrice.toFixed(2);
  });
 
}

cheese();

function argentina() {
  let price = 7.35;

  elargentinacost.innerText = price.toFixed(2);

  elAddargentina.addEventListener("click", () => {
    elargentinaNumber.innerText = +elargentinaNumber.innerText + 1;

    let newPrice = +elargentinacost.innerText + price;
    elargentinacost.innerText = newPrice.toFixed(2);
  });

  elRemoveargentina.addEventListener("click", () => {
    elargentinaNumber.innerText = +elargentinaNumber.innerText - 1;

    let newPrice = +elargentinacost.innerText - price;
    elargentinacost.innerText = newPrice.toFixed(2);
  });
 
}

argentina();

function gribnaya() {
  let price = 6.35;

  elgribnayacost.innerText = price.toFixed(2);

  elAddgribnaya.addEventListener("click", () => {
    elgribnayaNumber.innerText = +elgribnayaNumber.innerText + 1;

    let newPrice = +elgribnayacost.innerText + price;
    elgribnayacost.innerText = newPrice.toFixed(2);
  });

  elRemovegribnaya.addEventListener("click", () => {
    elgribnayaNumber.innerText = +elgribnayaNumber.innerText - 1;

    let newPrice = +elgribnayacost.innerText - price;
    elgribnayacost.innerText = newPrice.toFixed(2);
  });
 
}

gribnaya();

function Tomato() {
  let price = 7.35;

  eltomatocost.innerText = price.toFixed(2);

  elAddtomato.addEventListener("click", () => {
    eltomatoNumber.innerText = +eltomatoNumber.innerText + 1;

    let newPrice = +eltomatocost.innerText + price;
    eltomatocost.innerText = newPrice.toFixed(2);
  });

  elRemovetomato.addEventListener("click", () => {
    eltomatoNumber.innerText = +eltomatoNumber.innerText - 1;

    let newPrice = +eltomatocost.innerText - price;
    eltomatocost.innerText = newPrice.toFixed(2);
  });
 
}

Tomato();

function italian2() {
  let price = 8.35;

  elitalian2cost.innerText = price.toFixed(2);

  elAddItalian2.addEventListener("click", () => {
    elitalian2Number.innerText = +elitalian2Number.innerText + 1;

    let newPrice = +elitalian2cost.innerText + price;
    elitalian2cost.innerText = newPrice.toFixed(2);
  });

  elRemoveitalian2.addEventListener("click", () => {
    elitalian2Number.innerText = +elitalian2Number.innerText - 1;

    let newPrice = +elitalian2cost.innerText - price;
    elitalian2cost.innerText = newPrice.toFixed(2);
  });
 
}

italian2();