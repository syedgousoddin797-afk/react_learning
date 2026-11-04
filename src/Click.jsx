function greetHello(event){
        console.log("Hello, Good morning")
        console.log(event)
    }

function greetNight(){
    console.log("hii, Good night")
}


function Click(){

    return(
        <div>
            <button onClick={greetHello}>click for say for morning!</button>
            <button onClick={greetNight}>click for say for night</button>
        </div>
    )
}

export default Click