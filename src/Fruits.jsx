import Fruit from "./Fruit"

function Fruits({ fruits }){
    
    return(
        <>
        <ul>
            {fruits.map((ele)=>(
                <Fruit key={ele.name} name={ele.name} price={ ele.price > 70 ? ele.price : <a href="/">not disclosed</a>} emojy={ele.emojy} />
            ))}
        </ul>
        </>
    )
}

export default Fruits