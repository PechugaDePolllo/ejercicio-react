function Result({ a, b, operation }) {

  let result = 0

  switch (operation) {
    case "+":
      result = a + b
      break
    case "-":
      result = a - b
      break
    case "*":
      result = a * b
      break
    case "/":
      result = b !== 0 ? a / b : "Error (÷0)"
      break
    default:
      result = 0
  }

  return (
    <div className="alert alert-success">
      Resultado: {result}
    </div>
  )
}

export default Result