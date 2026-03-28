var modelName = "XYZ";
var duration = 0;

function recalculate() {
    var costLabel = document.getElementById("calculated-cost");
    var totalCost;

    if (modelName === "XYZ") {
        totalCost = duration * 100;
    } else {
        totalCost = duration * 213;
    }

    costLabel.innerHTML = totalCost.toFixed(2);
}

var modelButton = document.getElementById("model-button");

function changeModel() {
    var modelText = document.getElementById("model-text");

    if (modelName === "XYZ") {
        modelName = "CPRG";
        modelText.innerHTML = "Model CPRG";
    } else {
        modelName = "XYZ";
        modelText.innerHTML = "Model XYZ";
    }

    recalculate();
}

modelButton.addEventListener("click", changeModel);

var durationButton = document.getElementById("duration-button");

function changeDuration() {
    var durationText = document.getElementById("duration-text");
    duration = prompt("Enter the number of days:");
    durationText.innerHTML = duration;
    recalculate();
}

durationButton.addEventListener("click", changeDuration);
