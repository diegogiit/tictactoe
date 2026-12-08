import './App.css';
import { use, useState } from 'react';
import Header from './Header';
import Tablero from './Tablero';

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
      <Header turno={turno}/>
      <Tablero values={values}/>
    </div>
  );
}

export default App;
