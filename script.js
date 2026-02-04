function calculate(operation) {
    const a = document.getElementById("1st_num").value;
    const b = document.getElementById("2nd_num").value;
    const display = document.getElementById("ans");
    
    // Check if inputs are empty
    if (a === "" || b === "") {
        display.textContent = "Enter both numbers!";
        display.style.color = "var(--error)";
        return;
    }

    const num1 = Number(a);
    const num2 = Number(b);
    let result;

    switch(operation) {
        case 'add': result = num1 + num2; break;
        case 'sub': result = num1 - num2; break;
        case 'multi': result = num1 * num2; break;
        case 'divi': 
            if (num2 === 0) {
                display.textContent = "Cannot divide by 0!";
                display.style.color = "var(--error)";
                return;
            }
            result = num1 / num2; 
            break;
    }

    display.textContent = result;
    display.style.color = "var(--success)";
}
