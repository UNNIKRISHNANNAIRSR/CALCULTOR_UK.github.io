let display = document.getElementById("display");

/* ---------------- SWITCH MODE ---------------- */

function switchMode(mode) {
    document.querySelectorAll(".mode").forEach(m => m.classList.remove("active"));
    document.getElementById(mode + "Mode").classList.add("active");

    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    event.target.classList.add("active");

    display.innerText = "0";
}

/* ---------------- NORMAL CALC ---------------- */

function pressKey(val) {
    if (display.innerText === "0") display.innerText = val;
    else display.innerText += val;
}

function clearDisplay() {
    display.innerText = "0";
}

function deleteLast() {
    display.innerText = display.innerText.slice(0, -1) || "0";
}

function calculate() {
    try {
        display.innerText = eval(display.innerText);
    } catch {
        display.innerText = "Error";
    }
}

/* ---------------- LOGIC OPERATIONS ---------------- */

function logicOp(op) {
    const A = document.getElementById("logicA").value.trim();
    const B = document.getElementById("logicB").value.trim();
    let result = "";

    function isBinary(x) {
        return /^[01]+$/.test(x);
    }

    if (op === "NOTA") {
        if (!isBinary(A)) return alert("Enter valid binary A");
        result = [...A].map(x => x === "0" ? "1" : "0").join("");
    }
    else if (op === "NOTB") {
        if (!isBinary(B)) return alert("Enter valid binary B");
        result = [...B].map(x => x === "0" ? "1" : "0").join("");
    }
    else {
        if (!isBinary(A) || !isBinary(B)) return alert("Enter valid binary inputs");

        let len = Math.max(A.length, B.length);
        let a = A.padStart(len, "0");
        let b = B.padStart(len, "0");

        for (let i = 0; i < len; i++) {
            let bitA = a[i] === "1";
            let bitB = b[i] === "1";

            switch (op) {
                case "AND": result += (bitA && bitB) ? "1" : "0"; break;
                case "OR": result += (bitA || bitB) ? "1" : "0"; break;
                case "XOR": result += (bitA !== bitB) ? "1" : "0"; break;
                case "NAND": result += !(bitA && bitB) ? "1" : "0"; break;
                case "NOR": result += !(bitA || bitB) ? "1" : "0"; break;
            }
        }
    }

    // ⭐ Show result at top display instead of textbox
    display.innerText = result;
}

/* ---------------- CONVERTER ---------------- */

function binToDec() {
    let bin = document.getElementById("binInput").value.trim();
    if (!/^[01]+$/.test(bin)) return alert("Enter valid binary");

    let result = parseInt(bin, 2);

    // ⭐ Display result at top
    display.innerText = result;
}

function decToBin() {
    let dec = document.getElementById("decInput").value.trim();
    if (dec === "" || isNaN(dec)) return alert("Enter valid decimal");

    let result = Number(dec).toString(2);

    // ⭐ Display result at top
    display.innerText = result;
}

/* ---------------- DARK MODE ---------------- */

function toggleTheme() {
    document.body.classList.toggle("dark");
}
