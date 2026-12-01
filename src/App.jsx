import Background from "./components/Background";import Nav from "./components/Nav";import Hero from "./components/Hero";import About from "./components/About";import Skills from "./components/Skills";
import Projects from "./components/Projects";import Terminal from "./components/Terminal";import Contact from "./components/Contact";import Footer from "./components/Footer";
import {Wrap,Heading,Reveal} from "./components/ui";
export default function App(){
  return(<>
    <Background/>
    <Nav/>
    <main className="relative z-10">
      <Hero/><About/><Skills/><Projects/>
      <Wrap id="terminal">
        <Heading n="04" label="Terminal" title="Ask the terminal." sub="Type help to see what it can answer."/>
        <Reveal className="max-w-3xl"><Terminal/></Reveal>
      </Wrap>
      <Contact/>
    </main>
    <Footer/>
  </>);
}
