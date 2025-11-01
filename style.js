function getHistory() {
    return document.getElementById("history-value").innerText;
}
function printHistory(num) {
    document.getElementById("history-value").innerText;
}
function getOutput() {
    return document.getElementById("output-value").innerText;
}

function printOutput(num) {
    if (n == "") {
        document.getElementById("output-value").innerText=num;
    }
    else{
        document.getElementById("output-value").innerText = getFormattedNumber(num);
    }
}
function getFormattedNumber(num) {
    if (num == "-") {
        return "";
    }
    var n = Number(num);
    var value = n.toLocalString("en");
    return value;
}
function reverseNumberFormat(num) {
    return Number(num.replace(/,/g,''));
}
var operator = getElementByClass("operator");
for (var i=0; i < operator.length; i++) {
    operator[i].addEventListener('click', function () {
        if (this.id == "clear") {
            printHistory("");
            printOutput("");
        }
        else if (this.id == "blankspace") {
            var output = reverseNumberFormat(getOutput()).toString();
            if (output) {
                output = output.substr(0, output.length - 1);
                printOutput(output);
            }
        }
        else {
            var output = getOutput();
            var history = getHistory();
            if (output == "" && history != "") {
                if (isNaN(history[history.length - 1]))
            }
        }
    })
}
