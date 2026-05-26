import './App.css'
import header from './assets/header.png';
import navbar from './assets/navbar.png';
import hero from './assets/hero.png';
import CalculatePremium from './features/premium/CalculatePremium';

function App() {

  return (
    <>
      <div id="segment">
        <img src={header} alt="Header" />
        <img src={navbar} alt="Navbar" />
        <img src={hero} alt="Hero" />
      </div>
      <div id="main">
        <CalculatePremium/>
      </div>
    </>
  )
}

export default App
