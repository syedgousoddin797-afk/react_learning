function Array({ animals }){
    return(
        <div>
            <ul>
                {animals.map((ele,indx)=>{
                return <li key={indx}>{ele}</li>
            })}
            </ul>
        </div>
    )
}

export default Array