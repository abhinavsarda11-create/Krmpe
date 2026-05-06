import React from 'react'
import Props from './Components/Props'
import Fetching from './Components/Fetching'

const App = () => {
  return (
    <div>
      <h1>Q1.</h1>
      <Props />
      <hr />
      <h1>Q2.</h1>
      <Fetching />
    </div>
  )
}

export default App