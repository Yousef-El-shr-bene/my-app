"use client";

import { useState } from "react";

export default function Home() {
  const [counter, setCounter] = useState(0);

  let a = 0;
  function  PrintHello() {
    return <>
    <h1>{counter}</h1>
    </>
  }
  return (
    <div className="">
      <PrintHello />
      <button onClick={() => setCounter(counter + 1)}>Increment</button>
      <h1>{a}</h1>
      <button onClick={() => a = a + 1}>Increment</button>
    </div>
  );
}
