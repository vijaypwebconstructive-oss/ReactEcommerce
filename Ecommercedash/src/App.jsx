import React from 'react';
import CanvasApp from './CanvasApp';
import "./App.css"

function App(){
  return(
    <div className="canvas-container" style={{display:"flex", justifyContent:"flex-start", alignItems:"center", flexDirection:''}}>
      <CanvasApp/>
    </div>
  )
}

export default App;