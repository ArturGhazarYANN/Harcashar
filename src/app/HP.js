"use client";
import "./App.css";
import React, { useState } from "react";

const Answers = [
  {
    question: `Which ancient Armenian city was the capital of the Urartian Kingdom?`,
    answer: [
      `Yerevan (Երևան)`,
      `Armavir (Արմավիր)`,
      `Van (Վան)`,
      `Dvin (Դվին)`,
    ],
  }, 
  {
    question: `What was the name of the ancient Armenian alphabet’s creator?`,
    answer: [
      `Movses Khorenatsi (Մովսես Խորենացի)`,
      `Mesrop Mashtots (Մեսրոպ Մաշտոց)`,
      `Anania Shirakatsi (Անանիա Շիրակացի)`,
      `David Anhaght (Դավիթ Անհաղթ)`,
    ],
  }, ]

export default function App() {
const [page, setPage] = useState(1);


return (
<div className="container">
{page === 1 && (
<div className="page">
<h1 className="title">1ին էջ</h1>
<button className="btn" onClick={() => setPage(2)}>
next
</button>
</div>
)}


{page === 2 && (
<div className="page">
<h1 className="title">2րդ էջ</h1>
<button className="btn" onClick={() => setPage(1)}>
back
</button>
</div>
)}
</div>
);
}