function Counter(){
    let count = 0
    function Inc(){
        count+=1
        console.log(count);
    }
    return(
        <div>
            <button onClick={Inc}>Increase count</button>
        </div>
    )
}

export default Counter