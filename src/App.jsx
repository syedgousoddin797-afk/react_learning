import React from "react"
import Title from './Title'
import ProductTab from "./ProductTab"
import Fruits from "./Fruits"
import MsgBox from "./MsgBox"
import Click from "./Click"
import Form from "./Form"
import Counter from "./Counter"

function App(){


  let fruits = [
      {name:"Apple",price:100,emojy:"🍎"},
      {name:"Mango",price:70,emojy:"🥭"},
      {name:"banana",price:60,emojy:"🍌"},
      {name:"pinapple",price:80,emojy:"🍍"},
      {name:"orange",price:120,emojy:"🍊"}
  ]



  return(
    <div>
      {/* <h1>Good Morning, sir</h1>
      <Title/> */}

      {/* <ProductTab phone={phone} price={price}/> */}

      {/* <Fruits fruits={fruits}/>
      
      <MsgBox textcolor={"blue"} username={"Gousuddin"}/>
      <MsgBox textcolor={"pink"} username={"Tannu"}/> */}

      {/* <Click/> */}

      {/* <Form/> */}

      <Counter/>

    </div>
  )
}

export default App