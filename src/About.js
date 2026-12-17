import React from "react";
import { CREDITS } from "./productImages";
import "./App.css";

const About = () => {
  return (
    <div className="container">
      <div className="about-wrap">
        <span className="eyebrow">About</span>
        <h1>About this store demo</h1>
        <p>
          PC Store is a React storefront built as a portfolio project: a
          catalogue of computer parts with category filters, product pages and a
          cart flow, built on React, React Router and Bootstrap.
        </p>
        <p>
          This public version is a demo. Sign-in and checkout are switched off,
          no payment details are ever requested, and nothing can be ordered.
        </p>
        <h2 className="credits-title">Photo credits</h2>
        <p className="credits-intro">
          Product photos are freely licensed images from Wikimedia Commons,
          stored and served by this app. They show the kind of part each
          category is about, not the exact model named on the card.
        </p>
        <ul className="credits-list">
          {CREDITS.map(item => (
            <li key={item.file}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.title}
              </a>{" "}
              by {item.author} · {item.license}
            </li>
          ))}
        </ul>
        <p className="credit">
          Built by <b>Mohamed Ibrahem</b>
        </p>
      </div>
    </div>
  );
};

export default About;
