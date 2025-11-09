const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let input = "";


buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    const value = e.target.textContent;

    if (value === "C") {
      
      input = "";
      result.value = "";
    } 
    else if (value === "DEL") {
      
      input = input.slice(0, -1);
      result.value = input;
    } 
    else if (value === "=") {
     
      try {
        result.value = eval(input);
        input = result.value;
      } catch {
        result.value = "Error";
        input = "";
      }
    } 
    else {
     
      input += value;
      result.value = input;
    }
  });
});
