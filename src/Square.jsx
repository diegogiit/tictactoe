const casillaEstilo = {
    height: "100px",
    width: "100px"
}
export default function Casilla(props){
   
    function squareClick(){
        if(props.value==="-"){
             props.boardClick(props.rowIndex, props.columnIndex)
        }
    }

    return(
        <button style={casillaEstilo} onClick={squareClick} className={props.value==="-" ? "clickable" : "no_clickable"}> {props.value}</button>
    )
}