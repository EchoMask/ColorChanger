
const displayBox = document.getElementById('displayBox'); 
const colorButton = document.getElementById('colorButton'); 

const colors = ['red', 'blue', 'green', 'yellow', 'purple'];
let currentIndex = 0; 
colorButton.addEventListener('click', function() {
    
    currentIndex = (currentIndex + 1) % colors.length; 
    displayBox.style.backgroundColor = colors[currentIndex]; 
});