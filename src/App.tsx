import Nav from "./components/Nav"
import Hero from "./components/Hero"
import Positioning from "./components/Positioning"
import SelectedWork from "./components/SelectedWork"
import Products from "./components/Products"
import DigitalMarketing from "./components/DigitalMarketing"
import Academy from "./components/Academy"
import WhatWeBuild from "./components/WhatWeBuild"
import HowWeWork from "./components/HowWeWork"
import Technology from "./components/Technology"
import DarkStatement from "./components/DarkStatement"
import FinalCTA from "./components/FinalCTA"
import Footer from "./components/Footer"

export default function App() {
  return (
    <div style={{ backgroundColor: "#F7F5EF" }}>
      <Nav />
      <Hero />
      <Positioning />
      <SelectedWork />
      <Products />
      <DigitalMarketing />
      <Academy />
      <WhatWeBuild />
      <HowWeWork />
      <Technology />
      <DarkStatement />
      <FinalCTA />
      <Footer />
    </div>
  )
}
