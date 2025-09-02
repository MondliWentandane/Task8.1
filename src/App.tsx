import './App.css'
import NavBar from './components/heading';
import React from 'react';


function App() {
  return (
    <>
      <div id='mainBox' style={mainStyle}>
        <div style={topStyleAndBottom}>
          <div style={theDeff}></div>
          <div id='theRest' style={theRest}>
            <div id='one' style={theCycle}></div>
            <div id='too' style={theSquare}></div>
            <div id='three' style={theReactangle}></div>
            <div id='four' style={theReactangle}></div>
            <div id='five' style={theCycle}></div>
            <div id='six' style={theCycle}></div>
          </div>
        </div>
        <div id='bottom' style={bottomStyle}>
          <div style={theElementsB}>
            <div id='one' style={theReactangle}></div>
            <div id='too' style={theCycle}></div>
            <div id='three' style={theReactangle}></div>
            <div id='four' style={theBigCycle}></div>
            <div id='five' style={theLongReactangle}></div>
            <div id='six' style={theBigCycle}></div>
          </div>
        </div>
      </div>
     
    </>
  )

}

// ===== Below Is the Style ======
const mainStyle:React.CSSProperties = {
  backgroundColor: "green",
  width: "700px",
  height: "600px",
  display: 'flex',
  flexDirection: 'column'
}
const topStyleAndBottom:React.CSSProperties = {
  backgroundColor: 'white',
  display: 'inline-flex',
  gap: "5px",
  width: '100%',
  height: `50%`,
}
 const theDeff:React.CSSProperties ={
   backgroundColor: '#6c5cb4',
   width: '19%',
   height: '90%',
   marginTop: '10px',
   marginLeft: '10px'
 }
const theRest:React.CSSProperties = {
  width:'86%',
  height: '90%',
  marginTop: '10px',
  display: 'inline-flex',
  flexWrap: 'wrap',
  gap: '0.5rem'
}
const theCycle:React.CSSProperties ={
  backgroundColor: '#6c5cb4',
  width: '8rem',
  height: '8rem',
  borderRadius: '100%'
}
const theSquare:React.CSSProperties ={
  backgroundColor: '#6c5cb4',
  width: '8rem',
  height: '8rem',
}
const theReactangle:React.CSSProperties ={
  backgroundColor: '#6c5cb4',
  width: '16.5rem',
  height: '8rem',
}


//=== Below are the styles fot the displays in the box below =====
const bottomStyle:React.CSSProperties = {
  backgroundColor: 'rgb(163, 190, 231)',
  display: 'inline-flex',
  flexWrap: 'wrap',
  gap: "5px",
  width: '100%',
  height: `50%`,
  
}
const theLongReactangle:React.CSSProperties ={
  backgroundColor: '#6c5cb4',
  width: '23.5rem',
  height: '8rem',
  
  
}
const theElementsB:React.CSSProperties ={
  width: '100%',
  height: '90%',
  display: 'inline-flex',
  flexWrap: 'wrap',
  gap:'0.5rem',
  marginLeft: '10px'
  
}
const theBigCycle:React.CSSProperties ={
  backgroundColor: '#6c5cb4',
  width: '9rem',
  height: '9rem',
  borderRadius: '100%'
}

export default App
