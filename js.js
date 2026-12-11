const display = document.getElementById("result");
function appendcharacter(char) {
    
    if (display.value ==='0') {
        display.value = char;
    }else{
        display.value+=char;
    }
}
function clearDisplay() {
    if (display.value !='0') {
        display.value='';
    }
}

function deletlast() {
    display.value = display.value.slice(0,-1);
}

function calculator() {
    if (!display.value)  return;

    try {
        display.value =eval(display.value);
        
    } catch (error) {
        display.value ="Error";
    }
if (display.value ==="function Error() { [native code] }") {
    display.value =''
}
}