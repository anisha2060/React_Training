import React from "react";
import ReactDOM from "react-dom/client";
import Navbar from "./components/Navbar.js";
import Home from "./components/Home.js";
import Footer from "./components/Footer.js";

// import Navbar from "./components/Navbar.js";


// const heading= <h1>This is Heading first</h1>
//React.createElement("h1", {}, "hi anisha");

const rootDiv = ReactDOM.createRoot(document.getElementById("root"));
// rootDiv.render(<Navbar/>);
rootDiv.render(<Home/>);