import { useState } from "react"
import Inputs from "../components/Inputs"
import Buttons from "../components/Buttons"
import Result from "../components/Result"

function App() {

  const [a, setA] = useState(0)
  const [b, setB] = useState(0)
  const [operation, setOperation] = useState("+")

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">Calculadora React</h1>

      <Inputs 
        a={a} 
        b={b} 
        setA={setA} 
        setB={setB} 
      />

      <Buttons 
        operation={operation} 
        setOperation={setOperation} 
      />

      <Result 
        a={a} 
        b={b} 
        operation={operation} 
      />
    </div>
  )
}

export default App