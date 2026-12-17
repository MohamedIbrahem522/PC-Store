import React from "react";
import { CREDITS } from "./productImages";
import "./App.css";
import { useLang } from "./i18n";

const About = () => {
  const { t } = useLang();
  return (
    <div className="container">
      <div className="about-wrap">
        <span className="eyebrow">{t.aboutEyebrow}</span>
        <h1>{t.aboutTitle}</h1>
        <p>{t.aboutBody[0]}</p>
        <p>{t.aboutBody[1]}</p>
        <h2 className="credits-title">{t.creditsTitle}</h2>
        <p className="credits-intro">{t.creditsIntro}</p>
        <ul className="credits-list">
          {CREDITS.map(item => (
            <li key={item.file}>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {item.title}
              </a>{" "}
              — {item.author} · {item.license}
            </li>
          ))}
        </ul>
        <p className="credit">
          {t.builtBy} <b>Mohamed Ibrahem</b>
        </p>
      </div>
    </div>
  );
};

export default About;
