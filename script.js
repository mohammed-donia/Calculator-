(function() {
    "use strict";

    const exprEl = document.getElementById('expr');
    const resEl = document.getElementById('result');

    let expr = '';
    let resetNext = false;

    function update() {
        exprEl.textContent = expr;
        if (!expr) {
            resEl.textContent = '0';
            return;
        }
        try {
            let e = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
            let v = Function('"use strict";return (' + e + ')')();
            resEl.textContent = (v === undefined || v === null || !isFinite(v))
                ? 'Error'
                : Number(v).toLocaleString('en-US', { maximumFractionDigits: 10 });
        } catch (_) {
            resEl.textContent = 'Error';
        }
    }

    const calc = {
        num(n) {
            if (resetNext) { expr = ''; resetNext = false; }
            expr += n;
            update();
        },
        dot() {
            if (resetNext) { expr = '0'; resetNext = false; }
            const parts = expr.split(/[+\-*/%]/);
            const last = parts[parts.length - 1];
            if (!last.includes('.')) { expr += '.'; update(); }
        },
        op(o) {
            if (resetNext) resetNext = false;
            if (!expr) return;
            if (/[+\-*/%]$/.test(expr)) expr = expr.slice(0, -1);
            expr += o;
            update();
        },
        clear() {
            expr = '';
            resetNext = false;
            update();
        },
        del() {
            if (resetNext) { expr = ''; resetNext = false; }
            else { expr = expr.slice(0, -1); }
            update();
        },
        equals() {
            try {
                let e = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
                let v = Function('"use strict";return (' + e + ')')();
                expr = String(v);
                resetNext = true;
                update();
            } catch (_) {
                resEl.textContent = 'Error';
            }
        }
    };

    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const cmd = this.dataset.cmd;
            if (!cmd) return;
            const val = this.dataset.value;

            switch (cmd) {
                case 'num': calc.num(val); break;
                case 'dot': calc.dot(); break;
                case 'op': calc.op(val); break;
                case 'clear': calc.clear(); break;
                case 'del': calc.del(); break;
                case 'equals': calc.equals(); break;
                default: break;
            }
        });
    });
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        if (/[0-9]/.test(key)) { calc.num(key); e.preventDefault(); }
        else if (key === '.') { calc.dot(); e.preventDefault(); }
        else if (key === '+') { calc.op('+'); e.preventDefault(); }
        else if (key === '-') { calc.op('-'); e.preventDefault(); }
        else if (key === '*') { calc.op('*'); e.preventDefault(); }
        else if (key === '/') { calc.op('/'); e.preventDefault(); }
        else if (key === '%') { calc.op('%'); e.preventDefault(); }
        else if (key === 'Enter' || key === '=') { e.preventDefault(); calc.equals(); }
        else if (key === 'Backspace') { calc.del(); e.preventDefault(); }
        else if (key === 'Escape') { calc.clear(); e.preventDefault(); }
    });

    window.calc = calc;
})();