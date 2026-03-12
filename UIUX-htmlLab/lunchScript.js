var lunchArray = ["Grilled Chicken Sandwich", "Chicken Mayo Sandwich", "Chicken wrap", "Cheeseburger and Fries", "Chicken Carbonara"]

document.getElementById("lunchPhoto").addEventListener("click", function() {

var randomIndex = Math.floor(Math.random() * lunchArray.length);

alert(lunchArray[randomIndex]);
});