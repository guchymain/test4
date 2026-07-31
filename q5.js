const panel = document.getElementById("panel");
const button = document.getElementById("updateButton");

    button.addEventListener("click", function () {
      panel.textContent = "Panel Updated";
      panel.style.backgroundColor = "red";
      panel.style.borderRadius = "15px";
      panel.style.textAlign = "center";
    });