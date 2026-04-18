// Below are the elements that need to accesed. 
/*
What I need to do:
After user clicks on the start button, assign random colors to each pair. 
Set current to step 1:
Once the user clicks on a door, the door must disapear, revealing the card. 
set current to step 2: 
The player must click on another door
if correct, leave them open. 

if wrong: reopen the doors to both the cards. 


*/

const card1 = document.getElementById("card1"); 
const card2 = document.getElementById("card2"); 
const card3 = document.getElementById("card3"); 
const card4 = document.getElementById("card4"); 
const card5 = document.getElementById("card5"); 
const card6 = document.getElementById("card6"); 
const card7 = document.getElementById("card7"); 
const card8 = document.getElementById("card8"); 
const card9 = document.getElementById("card9"); 
const card10 = document.getElementById("card10"); 
const card11 = document.getElementById("card11"); 
const card12 = document.getElementById("card12");

// below are colors needed
// var colors = ["#FF0000", "#0000FF",  "#008000", "#FFFF00","#FF00FF" ,"#00FFFF" ];  
const cards = document.getElementsByClassName("cards"); 
const startButton = document.getElementById("startButton"); 
function getRandomInt(min, max) {
  var min = Math.ceil(min);
  var max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/*

*/ 
var firstPairs = []; 
var secondPairs = []; 
function changeColor() {
    startButton.style.backgroundColor = "blue"; 
    startButton.style.color = "white"; 

    let colorsCurr = ["#FF0000", "#0000FF", "#008000", "#FFFF00", "#FF00FF", "#00FFFF"];
    let listCards = Array.from(cards);

    for (let i = 0; i < cards.length / 2; i++) {

        // pick a random color
        let randColorIndex = getRandomInt(0, colorsCurr.length - 1);
        let randomColor = colorsCurr[randColorIndex];

        // pick first card
        let rand1 = getRandomInt(0, listCards.length - 1);
        let pair1 = listCards[rand1];
        listCards.splice(rand1, 1);

        // pick second card from the updated list
        let rand2 = getRandomInt(0, listCards.length - 1);
        let pair2 = listCards[rand2];
        listCards.splice(rand2, 1);

        // assign colors
        pair1.style.backgroundColor = randomColor;
        pair2.style.backgroundColor = randomColor;

        // remove used color
        colorsCurr.splice(randColorIndex, 1);
    }
}

startButton.addEventListener("click", changeColor);