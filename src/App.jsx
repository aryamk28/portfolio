import React from "react";
import Header from "./components/Header";
import Skills from "./components/Skills";
import Qualification from "./components/Qualification";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import './components/Qualification.css';
import About from "./components/About";
import Home from "./components/Home";
import Footer from "./components/Footer";


export default function App() {
  return (
    <div>
      <section className="py-0" ><Header /></section>
      <br /><br /><br />
      <section id="home" className="py-0"><Home /></section>
      <section id="about" className="py-0"><About /></section>
      <section id='skills' className='py-0'><Skills /></section>
      <section id='qualification' className='py-0'><Qualification /></section>
      <section id='projects' className='py-0'><Projects /></section>
      <section id='contact' className='py-0'><Contact /></section>
      <hr style={{ color: "gray" }} />
      <section className='py-0 bg-white'><Footer /></section>
    </div>
  );
}
