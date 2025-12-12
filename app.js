let winkelmandje = ["Bananen", "Whisky", "Chips", "Bonen", "Aardappelen"];

document.getElementById("output1").innerHTML = "Er zitten " + winkelmandje.length + " producten in je winkelmandje.";

document.getElementById("output2").innerHTML = "Uw producten zijn: " + winkelmandje.join(", ") + ".";

document.getElementById("output3").innerHTML = winkelmandje[3] + " staat op de vierde plaats in het winkelmandje.";

let nieuwmandje = [...winkelmandje];
nieuwmandje[1] = "Bier";

function addProduct() {
    let product = document.getElementById("inputProduct").value;
    winkelmandje.push(product);

    document.getElementById("output4").innerText =
        "Nieuwe lijst: " + winkelmandje.join(", ");
}

if (winkelmandje.length > 1){
    document.getElementById("output5").innerText =
    winkelmandje.join(", ");
} else {
    document.getElementById("output5").innerText =
        "U heeft niet genoeg producten in uw winkelmandje.";
}

if (winkelmandje[4] === "drop"){
    document.getElementById("output6").innerText =
    winkelmandje.join(",");
}
else {
    document.getElementById("output6").innerText =
        "U heeft geen drop in uw winkelmandje.";
}

let oudMandje = [...winkelmandje];

winkelmandje.splice(0, 2); 

document.getElementById("output7").innerText =
    "Oude mand: " + oudMandje.join(", ") +
    "\n" +
    "Nieuwe mand: " + winkelmandje.join(", ");

winkelmandje.sort();
document.getElementById("output8").innerText =
    "Gesorteerde mand: " + winkelmandje.join(", ");


let productenLijst = ""; 

for (let i = 0; i < winkelmandje.length; i++) {
    productenLijst += (i + 1) + ". " + winkelmandje[i] + "<br>";
}

document.getElementById("output9").innerHTML = "Producten in je winkelmandje:<br>" + productenLijst;