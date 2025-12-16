var display = document.getElementById("display");
var buttons = document.querySelectorAll(".btn");

var expression = "";

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var value = btn.innerText;

    
    if (value === "AC") {
      expression = "";
      display.value = "";
    }

    
    else if (value === "DEL") {
      expression = expression.slice(0, -1);
      display.value = expression;
    }

    
    else if (value === "=") {
      try {
        expression = eval(expression);
        display.value = expression;
      } catch {
        display.value = "Error";
        expression = "";
      }
    }


    else {
      expression += value;
      display.value = expression;
    }
  });


});

