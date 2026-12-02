import React from 'react'
import Navbar from './components/navbar'
import Hero from './components/hero'
import MidLevel from './components/midLevel'
import MidLevel2 from './components/MidLevel2'
import Hand from './components/Hand'
import Benefits from './components/Benefits'
import BlueSpring from './components/BlueSpring'
import PeakFlow from './components/PeakFlow'
import NatureSip from './components/NatureSip'


const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      {/* <MidLevel /> */}
      <MidLevel2 />
      <BlueSpring />
      <PeakFlow />
      <NatureSip />
      {/* <Hand /> */}
      {/* <Benefits /> */}
    </div>
  )
}

export default App
