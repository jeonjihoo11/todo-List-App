import { useRef, useState } from "react";

export function Timer() {
  const [count, setcount] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    if (timerRef.current) {
      return;
    }
    timerRef.current = setInterval(() => {
      setcount((c) => c + 1);
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  return (
    <>
      {count}

      <button onClick={startTimer}>시작</button>
      <button onClick={stopTimer}>멈춤!</button>
    </>
  );
}

export default Timer;
