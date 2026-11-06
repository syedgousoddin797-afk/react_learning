import React from "react"
import Title from './Title'
import ProductTab from "./ProductTab"
import Fruits from "./Fruits"
import MsgBox from "./MsgBox"
import Click from "./Click"
import Counter from "./Counter"
import LudoBoard from "./LudoBoard"
import Array from "./Array"
import Form from "./Form"
import CommentsForm from "./CommentsForm"
import SignupForm from "./SignupForm"
import UEffect from "./UEffect"

function App(){


  let fruits = [
      {name:"Apple",price:100,emojy:"🍎"},
      {name:"Mango",price:70,emojy:"🥭"},
      {name:"banana",price:60,emojy:"🍌"},
      {name:"pinapple",price:80,emojy:"🍍"},
      {name:"orange",price:120,emojy:"🍊"}
  ]

let animals = ["Lion", "Tiger", "Elephant", "Leopard", "Cheetah", "Wolf", "Fox", "Dog", "Cat", "Cow", "Buffalo", "Horse", "Donkey", "Goat", "Sheep", "Deer", "Bear", "Monkey", "Gorilla", "Zebra", "Giraffe", "Kangaroo", "Panda", "Rabbit", "Squirrel", "Camel", "Rhinoceros", "Hippopotamus", "Crocodile", "Snake", "Lizard", "Turtle", "Eagle", "Parrot", "Peacock", "Owl", "Penguin", "Sparrow", "Crow", "Duck", "Hen", "Ostrich", "Flamingo", "Dolphin", "Whale", "Shark", "Octopus", "Jellyfish", "Crab", "Lobster"];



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

      {/* <Counter/> */}

      {/* <LudoBoard/> */}

      {/* <Array animals={animals}/> */}

      {/* <Form/> */}

      {/* <CommentsForm/> */}

      {/* <SignupForm/> */}

      <UEffect/>
      
      
    </div>
  )
}

export default App