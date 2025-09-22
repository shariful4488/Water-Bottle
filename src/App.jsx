import { Suspense } from 'react'
import './App.css'
import Bottles from './components/Bottles/Bottles'

// const bottlesPromise = fetch('./bottles.json').then(res=> res.json());
// const bottlePromise2 = fetch("https://raw.githubusercontent.com/ProgrammingHero1/awesome-water-bottles/refs/heads/main/public/bottles.json").then(res=>res.json());

const bottlePromise = fetch('bottles.json').then(res=>res.json());

function App() {

//   const bottles =[
//    {id:1, name:'Pink Nike Bottle', price: 250, color:'pink'},
//    {id:2, name:'Pink Nike Bottle', price: 250, color:'pink'},
//    {id:3, name:'Pink Nike Bottle', price: 250, color:'pink'},
//    {id:4, name:'Pink Nike Bottle', price: 250, color:'pink'},
// ]


  return (
    <>
      <h1>Buy Awsome Water Bottle</h1>
      <Suspense fallback={<h3>Bottles are loading...</h3>}>
        <Bottles bottlePromise={bottlePromise}></Bottles>

      </Suspense>

      
    </>
  )
}

export default App
