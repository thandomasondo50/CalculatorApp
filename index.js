const display = document.getElementById("display");

function appendToDisplay(input){
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        display.value = eval(display.value);
    }
    catch{
        display.value = "Error"
    }
}

function eraseLast() {
  let display = document.getElementById("display");

  if (display.value.length > 0) {
    display.value = display.value.slice(0, -1);
  }
}