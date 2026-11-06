import { useState } from "react";

function LudoBoard(){

    let [moves, setMoves] = useState({blue:0, yellow:0, red:0, green:0})
    let [arr, setArr] = useState(["-no moves-"])

    function updateBlue(){
        
        console.log(moves.blue)
        setMoves((presMoves)=>{
            return {...presMoves, blue: presMoves.blue += 1}
        })

        
        setArr((presArr)=>{
            return [...presArr, "blue moves-"]
        })
    }

    function updateYellow(){
        
        console.log(moves.yellow)
        setMoves((presMoves)=>{
            return {...presMoves, yellow: presMoves.yellow += 1}
        })

    setArr((presArr)=>{
            return [...presArr, "Yellow moves-"]
        })
        
    }
    
    function updateRed(){
        
        console.log(moves.red)
        setMoves((presMoves)=>{
            return {...presMoves, red: presMoves.red += 1}
        })

        setArr((presArr)=>{
            return [...presArr, "Red moves-"]
        })
    }

    function updateGreen(){
        
        console.log(moves.green)
        setMoves((presMoves)=>{
            return {...presMoves, green: presMoves.green += 1}
        })

        setArr((presArr)=>{
            return [...presArr, "Green moves-"]
        })
    }
    return(
        <div>
            <div>
                <h1>Game Begin</h1>
                <h4>{arr}</h4>
                <h3>Blue count = {moves.blue} </h3>
                <button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
                <h3>yellow count = {moves.yellow}</h3>
                <button style={{backgroundColor:"yellow"}} onClick={updateYellow}>+1</button>
                <h3>red count = {moves.red}</h3>
                <button style={{backgroundColor:"red"}} onClick={updateRed}>+1</button>
                <h3>green count = {moves.green} </h3>
                <button style={{backgroundColor:"green"}} onClick={updateGreen}>+1</button>
            </div>
        </div>
    )
}

export default LudoBoard