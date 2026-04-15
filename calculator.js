let buttonData = document.querySelectorAll("button");

let buttonArray = Array.from(buttonData);

let displayInput = document.getElementById("Cal-Input");

let string = "";

function moveCursorToEnd() {
  displayInput.focus();
  displayInput.setSelectionRange(
    displayInput.value.length,
    displayInput.value.length
  );
}

moveCursorToEnd();

displayInput.addEventListener("focus", moveCursorToEnd);

displayInput.addEventListener("click", moveCursorToEnd);

displayInput.addEventListener("input", () => {
  string = displayInput.value;
  moveCursorToEnd();
});



buttonArray.forEach((button) => {

button.addEventListener("mousedown", (event) => {
event.preventDefault();
});

button.addEventListener("click",(event) => {



let Value = event.target.innerHTML;


if(Value === "DEL"){

string = string.slice(0, -1);

}

else if(Value === "AC"){

string = "";


}

else{


    string += Value;
}

displayInput.value = string;
moveCursorToEnd();
    


});


});









// for(let i = 0; i < displayInput.length; i++){
// console.log(displayInput[i]);
// }


// function Loop(){

// for(let i=0; i < buttonData.length; i++){


// buttonData[i].addEventListener("click", () => {


// console.log("Button Was Clicked");

// });


// }

// }
 
// Loop();

