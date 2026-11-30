function myFunction() { alert("Youu clicked the coffee cup!");}
function myFunctionCof() {alert("Youu clicked the computer!");}
function myFunctionPhone() {alert("Youu clicked the phone!");}

function showPlace(place, selectedItem) {
    let menuItems = document.querySelectorAll(".menuitem");
    menuItems.forEach(function(item) {
        item.classList.remove("active");
    });
    selectedItem.classList.add("active");
    let main = document.getElementById("mainContent");

    switch(place) {
        case "walk":
            main.style.backgroundColor="lightblue";
            document.getElementById("title").innerHTML = "The Walk";
            document.getElementById("description").innerHTML = "The walk from Monterosso to Riomaggiore will take approximately two hours.";
            document.getElementById("placeImage").src = "images/half.jpg";
            break;

        case "transport":
            main.style.backgroundColor="red";
            document.getElementById("title").innerHTML = "Transport";
            document.getElementById("description").innerHTML = "Discover the different ways to travel between the five villages.";
            document.getElementById("placeImage").src = "images/whole.jpg";
            break;

        case "history":
            main.style.backgroundColor="yellow";
            document.getElementById("title").innerHTML = "History";
            document.getElementById("description").innerHTML = "Learn about the history of Cinque Terre.";
            document.getElementById("placeImage").src = "images/joshblack.jpg";
            break;

        case "gallery":
            main.style.backgroundColor="green";
            document.getElementById("title").innerHTML = "Gallery";
            document.getElementById("description").innerHTML = "Explore pictures of Cinque Terre.";
            document.getElementById("placeImage").src = "images/catkembot.gif";
            break;
        default: 
            document.getElementById("title").innerHTML = "";
            document.getElementById("description").innerHTML = "";
            document.getElementById("placeImage").src = "";
            break;
    }
}

const dialog = document.getElementById("myDialog");

document.getElementById("openBtn").addEventListener("click", () => {
  dialog.showModal();
});

document.getElementById("closeBtn").addEventListener("click", () => {
  dialog.close();
});

