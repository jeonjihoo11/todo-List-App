import { useState } from "react";

export default function Quote() {
  const quotes = [
    "오늘은 오늘만큼 소중하다.",
    "실패는 성공의 어머니.",
    "작은 변화가 큰 차이를 만든다.",
  ];

  const [quote, setQuote] = useState(quotes[0]); // 화면에 보여줄 명언

  const handleClick = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div>
      <p>{quote}</p>
      <button onClick={handleClick}>명언 바꾸기</button>
    </div>
  );
}
