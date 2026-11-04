import { useState } from "react";

function Counter(){
    let [count, setCount] = useState(0)

    function Inc(){
        setCount(count+1)
        console.log(count)
    }

    function Dec(){
        setCount(count-1)
        console.log(count)
    }
    
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={Inc}>Increase count</button>
            <button onClick={Dec}>Decrease count</button>
        </div>
    )
}

export default Counter