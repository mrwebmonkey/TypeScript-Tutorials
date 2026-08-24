import { Span } from "next/dist/trace";
import React from "react";

interface data {
    name: string
    price: string
    discription?: string
    isSpecial?: boolean
}

const Card = (data: data) => {
  return (
    <div>
      <article>
        <h1>{data.name}</h1>
        <h4>{data.price}</h4>
        <p>{data.discription}</p>
        <p>{data.isSpecial &&  <span>⭐⭐⭐⭐⭐</span>}</p>
      </article>
    </div>
  );
};

export default Card;
