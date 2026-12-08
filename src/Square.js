const casillaEstilo = {
    height: "100px",
    width: "100px"
}
export default function Casilla(props){
    return(
        <button style={casillaEstilo}>{props.value}</button>
    )
}