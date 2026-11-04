function FormHandler(event){
    event.preventDefault();
    console.log("form was submitted")
}


function Form(){
    return(
        <form onSubmit={FormHandler}>
            <input type="text" placeholder="write something"/>
            <button>submit</button>
        </form>
    )
}

export default Form;