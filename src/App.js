import './App.css';
import { use, useState } from 'react';


const PLAYERX = "Player 1 - Xs"
const PLAYER0 = "Player 2 - 0s"


function App() {
  const [turno, setTurno] = useState(PLAYERX);
  const [values, setValues] = useState([ 
      ["-","-","-"],
      ["-","-","-"], 
      ["-","-","-"] 
    ]);
  
  
  return (
    <div className="App">
      <h2>TicTacToe</h2>
      <header className="myheader">Turn of {turno}</header>
      <div>
         {
            values.map((rowValues, index)=>{
              let row = rowValues.map((value, columnIndex)=>{
               return <button>{value}</button>
              })
              return <div>{row}</div>

            })

         }

      </div>
    </div>
  );
}

export default App;
