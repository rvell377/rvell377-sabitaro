/**
 * 超次元・錆び落とし職人・錆太郎 - ui_formatter.js
 * 数値、時間、倍率等のUI表示フォーマット関数を管理します。
 */

(function(window) {
    /**
     * 無効な値をチェックし、安全な代替値を返す内部関数
     */
    const isValid = (v) => {
        if (v === null || v === undefined) return false;
        if (v instanceof Decimal) {
            return isFinite(v.mag) && isFinite(v.layer) && !isNaN(v.mag) && !isNaN(v.layer);
        }
        return v !== -Infinity && !isNaN(v);
    };

    /**
     * Decimalオブジェクトのフォーマット (v0.1.2 刷新版)
     */
    const formatDecimal = (d, stateNotation = "Scientific") => {
        try {
            if (!(d instanceof Decimal)) d = Decimal.fromValue_noAlloc(d);
            
            if (d.sign === 0 || d.layer < 0 || (d.layer === 0 && d.mag < 1e-12)) return "0.00";
            if (!isFinite(d.mag) || !isFinite(d.layer)) {
                if (isNaN(d.mag) || isNaN(d.layer)) return "NaN";
                return (d.sign < 0 ? "-" : "") + "Infinity";
            }
            if (d.sign < 0) return "-" + formatDecimal(d.abs(), stateNotation);

            // 指数が 1e9 以上で再帰表記
            if (d.layer >= 2 || (d.layer === 1 && d.mag >= 1e9)) {
                return "e" + formatDecimal(d.log10(), stateNotation);
            }

            const lDec = d.log10();
            const l = lDec.toNumber();
            if (l < 3) return (d.toNumber() + 1e-9).toFixed(2);

            const e = Math.floor(l + 1e-12);
            const m = Math.pow(10, l - e);

            if (stateNotation === "Scientific") {
                let resM = m, resE = e;
                if (resM >= 9.995) { resM = 1; resE++; }
                return resM.toFixed(2) + 'e' + resE.toLocaleString();
            } else if (stateNotation === "Engineering") {
                let resE = Math.floor(e / 3) * 3;
                let resM = Math.pow(10, l - resE);
                if (resM >= 999.95) { resM = 1; resE += 3; }
                return resM.toFixed(2) + 'e' + resE.toLocaleString();
            } else if (stateNotation === "Standard") {
                const abbreviations = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "Ud", "Dd", "Td", "Qad", "Qid", "Sxd", "Spd", "Ocd", "Nod", "Vg"];
                const index = Math.floor(e / 3);
                if (index < abbreviations.length && index >= 0) {
                    let resE = index * 3, resM = Math.pow(10, l - resE);
                    if (resM >= 999.95) { 
                        resM = 1; 
                        if (index + 1 < abbreviations.length) return "1.00" + abbreviations[index + 1];
                    }
                    return resM.toFixed(2) + abbreviations[index];
                }
                let resM = m, resE = e;
                if (resM >= 9.995) { resM = 1; resE++; }
                return resM.toFixed(2) + 'e' + resE.toLocaleString();
            }
            return m.toFixed(2) + 'e' + e.toLocaleString();
        } catch (e) {
            console.error("formatDecimal error:", e);
            return "ERR_D";
        }
    };

    const formatLog = (l, stateNotation = "Scientific") => {
        if (!isValid(l)) return "0.00";
        if (l === Infinity || (l instanceof Decimal && isFinite(l.layer) && !isFinite(l.mag) && l.mag > 0)) return "Infinity";
        try {
            const d = Decimal.pow(10, l);
            return formatDecimal(d, stateNotation);
        } catch (e) {
            console.error("formatLog error:", e, l);
            return "ERR_L";
        }
    };

    const formatTime = (s) => {
        if (s < 60) return s.toFixed(1) + "s";
        if (s < 3600) return Math.floor(s / 60) + "m " + (s % 60).toFixed(0) + "s";
        return Math.floor(s / 3600) + "h " + Math.floor((s % 3600) / 60) + "m";
    };

    const formatX = (val, notation) => "x" + formatLog(val, notation);
    const formatGain = (val, notation) => "+" + formatLog(val, notation);

    window.formatDecimal = formatDecimal;
    window.formatLog = formatLog;
    window.formatTime = formatTime;
    window.formatX = formatX;
    window.formatGain = formatGain;
})(window);
