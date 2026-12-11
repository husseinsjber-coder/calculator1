const display = document.getElementById("result");
 let sh = document.getElementById('sh');
 let x ;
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
        localStorage.recent= JSON.stringify(display.value);
        showRecent()
    } catch (error) {
        display.value ="Error";
    }
if (display.value ==="function Error() { [native code] }") {
    display.value =''
}
}


function showRecent() {
    if (display.value ==="function Error() { [native code] }") {
    display.value =''
}
if (display.value !='') {
            sh.textContent = display.value ;
    
}}