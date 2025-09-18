import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

export const Welcome = () => {
  const nom = "Ryan Feussi";
  return (
    <div className="">
      <h2>
        Bienvenue{" "}
        {nom === "Ryan Feussi" ? "Ryan Feussi Dev Programme" : "Inconnue"} dans
        mon application React !
      </h2>
      <p>
        <Test />
      </p>
    </div>
  );
};

const h2 = React.createElement('h2', null, "Voici un titre avec react sans jsx")

export const Test = () => {
  const age = 18;
  return (
    <div>
      <h2>Test Component</h2>
      <p>This is a test component.</p>
      {age >= 18 ? <p>Vous etes majeur</p> : <p>Vous etes mineur</p>}
    </div>
  );
};

createRoot(document.querySelector("#root")!).render(
  <div>
    <Welcome />
    <Welcome />
    <Welcome />
  </div>
);
