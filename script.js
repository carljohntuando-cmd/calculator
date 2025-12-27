const output = document.getElementById("output");
const pad = document.querySelector(".pad");
const themeBtn = document.getElementById("themeBtn");

const OPS = new Set(["+", "-", "*", "/"]);

/* Append a value with validation (operators, decimals, parens) */
function appendValue(value) {
    const v = output.value;
    const last = v.slice(-1);

    if (value === ".") {
        // prevent multiple decimals in the current number
        let i = v.length - 1;
        while (i >= 0 && /[0-9.]/.test(v[i])) i--;
        const current = v.slice(i + 1);
        if (current.includes(".")) return;
        output.value += ".";
        return;
    }

    if (OPS.has(value)) {
        if (v === "") {
            // only allow unary minus at start
            if (value === "-") output.value = "-";
            return;
        }
        if (OPS.has(last)) {
            // replace last operator with new one
            output.value = v.slice(0, -1) + value;
            return;
        }
        if (last === "(") {
            // don't allow other operators directly after '('
            if (value === "-") output.value += "-";
            return;
        }
        output.value += value;
        return;
    }

    if (value === "(") {
        if (/[0-9)]/.test(last)) output.value += "*"; // implicit multiplication
        output.value += "(";
        return;
    }

    if (value === ")") {
        // only add ')' if there is an unmatched '('
        const open = (v.match(/\(/g) || []).length;
        const close = (v.match(/\)/g) || []).length;
        if (open > close && last !== "(" && !OPS.has(last)) output.value += ")";
        return;
    }

    // digits
    if (/[0-9]/.test(value)) {
        output.value += value;
    }
}

/* Button handling using event delegation */
pad.addEventListener("click", e => {
    if (e.target.tagName !== "BUTTON") return;

    const value = e.target.dataset.value;
    const action = e.target.dataset.action;

    if (action === "clear") {
        output.value = "";
        return;
    }

    if (action === "delete") {
        output.value = output.value.slice(0, -1);
        return;
    }

    if (action === "equals") {
        calculate();
        return;
    }

    if (value) appendValue(value);
});

/* Safe expression evaluation using shunting-yard + RPN eval */
function tokenize(expr) {
    const tokens = [];
    for (let i = 0; i < expr.length; i++) {
        const ch = expr[i];
        if (ch === " ") continue;
        if (/[0-9.]/.test(ch)) {
            let num = ch;
            while (i + 1 < expr.length && /[0-9.]/.test(expr[i + 1])) {
                num += expr[++i];
            }
            if ((num.match(/\./g) || []).length > 1) throw new Error("Invalid number");
            tokens.push(num);
            continue;
        }

        if (ch === "+" || ch === "*" || ch === "/") {
            tokens.push(ch);
            continue;
        }

        if (ch === "-") {
            // unary if at start or after operator or after '('
            const prev = tokens[tokens.length - 1];
            if (!prev || OPS.has(prev) || prev === "(") {
                tokens.push("u-");
            } else {
                tokens.push("-");
            }
            continue;
        }

        if (ch === "(" || ch === ")") {
            tokens.push(ch);
            continue;
        }

        throw new Error("Invalid character");
    }
    return tokens;
}

function toRPN(tokens) {
    const out = [];
    const ops = [];
    const prec = {"u-": 4, "*": 3, "/": 3, "+": 2, "-": 2};
    const assoc = {"u-": "right", "*": "left", "/": "left", "+": "left", "-": "left"};

    for (const token of tokens) {
        if (/^[0-9.]+$/.test(token)) out.push(token);
        else if (token === "(") ops.push(token);
        else if (token === ")") {
            while (ops.length && ops[ops.length - 1] !== "(") {
                out.push(ops.pop());
            }
            if (!ops.length) throw new Error("Mismatched parentheses");
            ops.pop(); // remove '('
        } else {
            while (ops.length) {
                const top = ops[ops.length - 1];
                if (top === "(") break;
                if ((assoc[token] === "left" && prec[token] <= prec[top]) || (assoc[token] === "right" && prec[token] < prec[top])) {
                    out.push(ops.pop());
                    continue;
                }
                break;
            }
            ops.push(token);
        }
    }

    while (ops.length) {
        const t = ops.pop();
        if (t === "(" || t === ")") throw new Error("Mismatched parentheses");
        out.push(t);
    }
    return out;
}

function evalRPN(rpn) {
    const stack = [];
    for (const token of rpn) {
        if (/^[0-9.]+$/.test(token)) stack.push(Number(token));
        else if (token === "u-") {
            const a = stack.pop();
            if (a === undefined) throw new Error("Invalid expression");
            stack.push(-a);
        } else {
            const b = stack.pop();
            const a = stack.pop();
            if (a === undefined || b === undefined) throw new Error("Invalid expression");
            switch (token) {
                case "+": stack.push(a + b); break;
                case "-": stack.push(a - b); break;
                case "*": stack.push(a * b); break;
                case "/":
                    if (b === 0) throw new Error("Division by zero");
                    stack.push(a / b); break;
                default: throw new Error("Unknown operator");
            }
        }
    }
    if (stack.length !== 1) throw new Error("Invalid expression");
    return stack[0];
}

function calculate() {
    try {
        if (!output.value) return;
        const tokens = tokenize(output.value);
        const rpn = toRPN(tokens);
        let result = evalRPN(rpn);
        // reduce floating point noise
        if (!Number.isInteger(result)) result = parseFloat(result.toPrecision(12));
        output.value = String(result);
    } catch (err) {
        output.value = "Error";
        setTimeout(() => output.value = "", 1000);
    }
}

/* Keyboard support */
document.addEventListener("keydown", e => {
    if (e.key === "Backspace") {
        output.value = output.value.slice(0, -1);
        return;
    }
    if (e.key === "Enter") {
        calculate();
        return;
    }
    if (e.key === "Escape") {
        output.value = "";
        return;
    }

    // allow numbers, operators, parentheses, and dot
    if (/^[0-9+\-*/().]$/.test(e.key)) {
        appendValue(e.key);
        return;
    }
});

/* Theme toggle */
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeBtn.textContent =
        document.body.classList.contains("light") ? "☀" : "🌙";
});
