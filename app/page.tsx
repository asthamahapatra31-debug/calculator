'use client';

import { useState } from "react";

export default function Home() {

  const rows = [
    ["7", "8", "9", "÷"],
    ["4", "5", "6", "×"],
    ["1", "2", "3", "−"],
    ["±", "0", ".", "+"]
  ];

  const operators = ["+", "−", "×", "÷"];

  const [display, setDisplay] = useState("0");
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [op, setOp] = useState("");
  const [resultShown, setResultShown] = useState(false);

  const calc = (
    a: string,
    b: string,
    o: string
  ) => {

    const x = Number(a);
    const y = Number(b);

    if (o === "+") return x + y;
    if (o === "−") return x - y;
    if (o === "×") return x * y;
    if (o === "÷") return y ? x / y : 0;

    return 0;
  };

  const reset = () => {
    setDisplay("0");
    setNum1("");
    setNum2("");
    setOp("");
    setResultShown(false);
  };

  const update = (
    current: string,
    value: string,
    setValue: Function
  ) => {

    // Prevent multiple decimals
    if (
      value === "." &&
      current.includes(".")
    ) return;

    // Max 10 digits
    const digits =
      current.replace(".", "").length;

    if (
      digits >= 10 &&
      value !== "."
    ) return;

    const updated =
      current === "0"
        ? value
        : current + value;

    setValue(updated);
    setDisplay(updated);
  };

  const handle = (value: string) => {

    // CLEAR
    if (value === "C") {
      reset();
      return;
    }

    // BACKSPACE
    if (value === "⌫") {

      if (resultShown) return;

      const current =
        op ? num2 : num1;

      const updated =
        current.slice(0, -1);

      op
        ? setNum2(updated)
        : setNum1(updated);

      setDisplay(updated || "0");

      return;
    }

    // EQUAL
    if (value === "=") {

      if (num1 && num2 && op) {

        const rawResult =
          calc(num1, num2, op);

        if (rawResult > 9999999999 || rawResult < -9999999999) {

          setDisplay("Error");
          setNum1("");
          setNum2("");
          setOp("");
          setResultShown(true);

          return;
        }

        let result = "";

        let wholeDigits = String(
          Math.abs(rawResult)
        ).split(".")[0].length;

        let decimalDigits = 10 - wholeDigits;

        // Round decimal numbers
        const finalResult =
          Number.isInteger(rawResult)
            ? rawResult
            : Number(rawResult.toFixed(decimalDigits));


        result = String(finalResult);

        setDisplay(result);

        setNum1(
          result
        );

        setNum2("");
        setOp("");
        setResultShown(true);
      }

      return;
    }

    // PLUS / MINUS
    if (value === "±") {

      if (op) {

        let updated = "";

        if (num2.startsWith("-")) {
          updated = num2.slice(1);
        } else {
          updated = "-" + num2;
        }

        setNum2(updated);
        setDisplay(updated || "0");

      } else {

        let updated = "";

        if (num1.startsWith("-")) {
          updated = num1.slice(1);
        } else {
          updated = "-" + num1;
        }

        setNum1(updated);
        setDisplay(updated || "0");
      }

      return;
    }

    // OPERATORS
    if (operators.includes(value)) {

      if (num1 && num2 && op) {

        const result = String(
          calc(num1, num2, op)
        );

        setDisplay(result);
        setNum1(result);
        setNum2("");
      }

      else if (display !== "0") {

        setNum1(display);
      }

      setOp(value);
      setResultShown(false);

      return;
    }

    // NEW NUMBER AFTER RESULT
    if (resultShown) {

      reset();

      update("", value, setNum1);

      return;
    }

    op
      ? update(
        num2,
        value,
        setNum2
      )
      : update(
        num1,
        value,
        setNum1
      );
  };

  const style = (btn: string) => `
    h-16 rounded-2xl text-lg font-semibold
    border border-white/10
    transition-all duration-300
    active:scale-95 hover:scale-105

    ${operators.includes(btn)
      ? "bg-gradient-to-br from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/30"
      : ["C", "⌫"].includes(btn)
        ? "bg-red-500/20 text-red-300"
        : "bg-white/10 text-white hover:bg-white/20"
    }
  `;

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-700/30 blur-3xl rounded-full top-0 left-0 animate-pulse"></div>

      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-3xl rounded-full bottom-0 right-0 animate-pulse"></div>

      {/* Calculator */}
      <div className="relative w-[430px] p-6 rounded-[35px] border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_0_60px_rgba(168,85,247,0.25)]">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold text-white">
            CALCULATOR
          </h1>

          <div className="flex gap-2">
            {["red", "yellow", "green"].map(c => (
              <span
                key={c}
                className={`w-3 h-3 rounded-full bg-${c}-400`}
              />
            ))}
          </div>

        </div>

        {/* Display */}
        <div className="h-28 mb-6 p-5 rounded-3xl bg-black/40 border border-white/10 flex items-end justify-end shadow-inner overflow-hidden">

          <h2 className="text-5xl font-light text-white tracking-wider">
            {display}
          </h2>

        </div>

        {/* Buttons */}
        <div className="grid gap-4">

          {rows.map((row, i) => (

            <div
              key={i}
              className="grid grid-cols-4 gap-4"
            >

              {row.map(btn => (

                <button
                  key={btn}
                  onClick={() =>
                    handle(btn)
                  }
                  className={style(btn)}
                >
                  {btn}
                </button>

              ))}

            </div>

          ))}

          {/* Bottom Row */}
          <div className="grid grid-cols-4 gap-4">

            <button
              onClick={() => handle("C")}
              className={style("C")}
            >
              C
            </button>

            <button
              onClick={() => handle("⌫")}
              className={style("⌫")}
            >
              ⌫
            </button>

            <button
              onClick={() => handle("=")}
              className="col-span-2 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 text-white font-semibold shadow-lg shadow-purple-500/30 hover:scale-105 active:scale-95 transition-all"
            >
              =
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}