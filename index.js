const buttonsEl=document.querySelectorAll("button");
const inputFieldEL=document.getElementById("result");

for(let i=0;i<buttonsEl.length;i++){
    buttonsEl[i].addEventListener("click",()=>{
        const buttonValue = buttonsEl[i].textContent;
        if(buttonValue==="c"){
            clearResult();
        }
        else if(buttonValue==="="){
            calculateResult();
        }
        else{
            appendValue(buttonValue);
        }
    });
}
 
function clearResult(){
    inputFieldEL.value=" ";
}

function calculateResult(){
 inputFieldEL.value=eval(inputFieldEL.value)
}

function appendValue(buttonValue){
   inputFieldEL.value+=buttonValue;
}