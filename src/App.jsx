import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import Header from './Header';
import Board from './Board';
import Reset from './Reset';

const PLAYERX = "Player 1 - Xs"
const PLAYER0 = "Player 2 - 0s"


function App() {
  const [turno, setTurno] = useState(PLAYERX);
  const [values, setValues] = useState([ 
      ["-","-","-"],
      ["-","-","-"], 
      ["-","-","-"] 
    ]);
  const [moves, setMoves]= useState(0);

  useEffect(()=>{
    async function fetchData() {
      const res = await fetch("https://api.npoint.io/c734e05e43c5b87dd971");
      const json = await res.json();
      setTurno(json.turno);
      setValues(json.values);
      setMoves(json.moves);
    }
    fetchData();
  },[])
  
 function appClick(rowNumber, columnNumber){
  let valuesCopy = JSON.parse(JSON.stringify(values));
  let newMovement = turno===PLAYERX ? "X" : "0";
  valuesCopy[rowNumber][columnNumber] = newMovement;
  setTurno(turno===PLAYERX ? PLAYER0 : PLAYERX);
  setValues(valuesCopy);
  setMoves(moves=>moves+1);
}


function resetClick(){
  setTurno(turno===PLAYERX ? PLAYER0 : PLAYERX);
  setValues([ 
      ["-","-","-"],
      ["-","-","-"], 
      ["-","-","-"] 
    ]);
  setMoves(0);
}
  
  return (
    <div className="App">
      <h2>TicTacToe</h2>
      <Header turno={turno}/>
      <Board values={values} appClick={appClick}/>
      <h3>Número de movimientos: {moves}</h3>
      <Reset resetClick={resetClick}/>
    </div>
  );
}

export default App;
