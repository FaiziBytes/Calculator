let inputValue = "";
document.querySelector("#inputValue").addEventListener("input", (e) => {
      inputValue = e.target.value;
});

function clearInput(ac) {
      document.querySelector("#inputValue").value = "";
      inputValue = "";
}

function givingInput(put) {
      document.querySelector("#inputValue").value += put;
      inputValue += put;
}


let elements = document.querySelectorAll(".elements");
elements.forEach((element)=>{
      element.addEventListener("mouseenter",()=>{
            element.style.transform = "scale(1.03)";
      })

       element.addEventListener("mouseleave",()=>{
            element.style.transform = "scale(1)";
      })
})


function assignmentOperator() {

      if (inputValue.startsWith("%") || inputValue.startsWith("/") || inputValue.startsWith("*") ||
            inputValue.startsWith("+") || inputValue.startsWith("-")  || inputValue.startsWith("!") ||
             inputValue.endsWith("√")
      ) {
            document.querySelector("#inputValue").value = "error";
            inputValue = "error";
      }

      else if(inputValue.endsWith("!")){
            let splittedValue = inputValue.split("!");
            let number = + splittedValue[0];
            let answer = 1;
            for(let i=number; i>1; i--){
                  answer *=i;
            }
            document.querySelector("#inputValue").value = answer;
            inputValue = answer;
      }

      else if(inputValue.startsWith("√")){
      let splittedValue = inputValue.split("√");
      console.log();
      let squareRoot = ( Math.sqrt( + splittedValue[1]));
      document.querySelector("#inputValue").value =squareRoot
      inputValue = squareRoot;
      }

      else{
      let splittedValue = inputValue.split(/[\+\-\*\/%?]/);
      let newValue = [...splittedValue];
      document.querySelector("#inputValue").value = splittedValue;
      let operators = []
      for (let i = 0; i < inputValue.length; i++) {
            if (inputValue[i] == "+" || inputValue[i] == "-" ||
                  inputValue[i] == "*" || inputValue[i] == "/" || inputValue[i] == "%") {
                  operators.push(inputValue[i]);
            }
      }

      let operatorIndex = 0;
      for (let i = 1; i < newValue.length; i += 2) {
            newValue.splice(i, 0, operators[operatorIndex]);
            operatorIndex += 1;
      }
      console.log(newValue);
      while (newValue.length > 1) {
            if (newValue.includes("/")) {
                  newValue.splice(newValue.indexOf("/") - 1, 3, 
                  (+ newValue[newValue.indexOf("/") - 1] / (+ newValue[newValue.indexOf("/") + 1])));
            }

            else if (newValue.includes("*")) {
                  newValue.splice(newValue.indexOf("*") - 1, 3,
                        (+ newValue[newValue.indexOf("*") - 1] * (+ newValue[newValue.indexOf("*") + 1])));
            }

            else if (newValue.includes("+")) {
                  newValue.splice(newValue.indexOf("+") - 1, 3,
                        (+ newValue[newValue.indexOf("+") - 1] + (+ newValue[newValue.indexOf("+") + 1])));
            }

            else if (newValue.includes("-")) {
                  newValue.splice(newValue.indexOf("-") - 1, 3,
                        (  ( + newValue[newValue.indexOf("-") - 1] - (+ newValue[newValue.indexOf("-") + 1])))
                  
                  );
            }

            else if (newValue.includes("%")) {
                  newValue.splice(newValue.indexOf("%") - 1, 3,
                        (+ newValue[newValue.indexOf("%") - 1] % (+ newValue[newValue.indexOf("%") + 1])));
            }
 
      }
      document.querySelector("#inputValue").value = newValue[0];
      inputValue = newValue[0];
}}

document.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
            assignmentOperator();
      }

});



closures
lexical scoping