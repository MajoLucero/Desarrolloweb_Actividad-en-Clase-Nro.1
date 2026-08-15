import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function Navbar({ titulo }) {
  const activo = true;

  return (
    <nav className="nav">
      <h1 style={{ color: "gray" }}>{titulo}</h1>
      <ul>
        <li>
          {" "}
          <a
            style={activo ? { color: "orange" } : { color: "purple" }}
            href="#"
          >
            inicio
          </a>{" "}
        </li>
        <li>
          <a href="#">contacto</a>
        </li>
      </ul>
    </nav>
  );
}

function Main() {
  return (
    <main className="main">
      <h2>Informacion academica del año {new Date().getFullYear()}</h2>
    </main>
  );
}

function Footer({ nombre, carrera }) {
  return (
    <footer className="footer">
      <p>
        Desarrolado por {nombre} estudiante de la carrrera: {carrera}
      </p>
    </footer>
  );
}

const titulo = "Instituto del Milagro";
const nombre = "Majo Lucero";
const carrera = "Analista de sistemas";

function App() {
  return (
    <div>
      <Navbar titulo={titulo} />
      <Main />
      <Footer carrera={carrera} nombre={nombre} />
    </div>
  );
}

export default App;
