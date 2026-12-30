
let display = document.getElementById("display");
function appendValue(value){
    if(display.value === "0"){
        display.value = value;
    }
    else{
        display.value += value;
    }
}
function clearDisplay(){
    display.value = "0";
}
function deleteLast(){
    display.value = display.value.slice(0, -1);

    if(display.value === ""){
        display.value = "0";
    }


}
function calculate(){
    try {
        let result = eval(display.value);

        if(!Number.isFinite(result)){
            throw new Error("Invalid calculation");
        }
        display.value = result;
    }
    catch{
        display.value = "Error";
    }
}
