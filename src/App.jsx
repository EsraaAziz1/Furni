
import ResponsiveAppBar from './components/Navbar'
import Hero from './components/hero'
import Product from "./components/product"; 
import WhyChooseUS from './components/whyChoose';
import WeHelp from './components/weHelp'
import CardChairs from './components/card'

function App() {

  return (
    <>
      <ResponsiveAppBar />
      <Hero />
      <Product/>
      <WhyChooseUS/>
      <WeHelp/>
      <CardChairs/>
    </>
  )
}

export default App
