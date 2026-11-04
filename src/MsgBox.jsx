function MsgBox({textcolor, username}){

    return(
        <>
        <h1 style={{color: textcolor}}> {username}</h1>
        </>
    )
}

export default MsgBox;