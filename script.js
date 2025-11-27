function playClick() {
    document.getElementById("clickSound").play();
}

function playConvert() {
    document.getElementById("convertSound").play();
}

/* Conversion Logic */
function convert() {
    let value = parseFloat(document.getElementById("value").value);
    let unit = document.getElementById("unit").value;
    let resultBox = document.getElementById("result");

    if (isNaN(value)) {
        resultBox.innerHTML = "<span style='color:red;'>Enter a valid number!</span>";
        return;
    }

    let c, f, k;

    if (unit === "C") {
        c = value;
        f = (value * 9/5) + 32;
        k = value + 273.15;
    } else if (unit === "F") {
        c = (value - 32) * 5/9;
        f = value;
        k = c + 273.15;
    } else {
        c = value - 273.15;
        k = value;
        f = (c * 9/5) + 32;
    }

    resultBox.innerHTML = `
        <strong>${c.toFixed(2)} °C</strong><br>
        <strong>${f.toFixed(2)} °F</strong><br>
        <strong>${k.toFixed(2)} K</strong>
    `;

    // Animate result
    resultBox.style.animation = "pop 0.5s ease";

    setTimeout(() => resultBox.style.animation = "", 500);
}

/* Result pop animation */
document.head.insertAdjacentHTML("beforeend", `
<style>
@keyframes pop {
    0% { transform: scale(0.7); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
}
</style>
`);

/* Theme Switcher */
function changeTheme(color) {
    if (color === "purple") {
        document.documentElement.style.setProperty("--main", "#d400ff");
    } else if (color === "red") {
        document.documentElement.style.setProperty("--main", "#ff0044");
    } else {
        document.documentElement.style.setProperty("--main", "#00eaff");
    }
}
