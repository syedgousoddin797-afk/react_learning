import { useState, useEffect } from "react"

function UEffect(){

    let [countx, setCountx] = useState(0)
    let [county, setCounty] = useState(0)

    

    let Inc = () =>{
        setCountx(()=>{
            return countx+1
        })
    }

    let Dec = () =>{
        setCounty(()=>{
            return county+1
        })
    }

    useEffect(function printSomething() {
        console.log("this is a side-effect")
    }, [countx]);


    return(
        <div>
            <h1>countX ={countx}</h1>
            <button onClick={Inc}>Increase</button>
            <h1>countY ={county}</h1>
            <button onClick={Dec}>Increase</button>
        </div>
    )
}

export default UEffect