import './App.css'
import { useState } from 'react'
import IntroScene from './components/scenes/introScene/IntroScene';


function App() {
  const [scene, setScene] = useState("intro");
  const [energy, setEnergy] = useState(100);

  const goTo = (nextScene) => {
    setEnergy(energy - 10);
    setScene(nextScene);
  }

  return (
    <div className="app">
      <div className='intro-container'>
        <IntroScene title={"introducción: Quien Fuí, Quien Soy, Quien Seré"} />
      </div>
    </div>
  )
}

export default App
