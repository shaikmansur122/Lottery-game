import { useState } from "react";
import { genTicket, sum } from "./help";

export default function Lottery() {

  const [ticket, setTicket] = useState(() => genTicket(3));

  const isWon = sum(ticket) === 15;

  function newTicket() {
    setTicket(genTicket(3));   // 🔥 This should change state
  }

  return (
    <div>
      <h1>Lottery Game 🎰</h1>

      <div>
        {ticket.map((num, index) => (
          <span key={index} style={{fontSize: "2rem", margin: "10px"}}>
            {num}
          </span>
        ))}
      </div>

      <h2>{isWon ? "🎉 You Won!" : "❌ Try Again"}</h2>

      <button onClick={newTicket}>
        Buy-NewTicket
      </button>
    </div>
  );
}
