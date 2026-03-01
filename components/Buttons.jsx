function Buttons({ operation, setOperation }) {

  const operations = ["+", "-", "*", "/"]

  return (
    <div className="mb-3">
      {operations.map((op) => (
        <button
          key={op}
          className={`btn m-2 ${
            operation === op 
              ? "btn-success" 
              : "btn-outline-success"
          }`}
          onClick={() => setOperation(op)}
        >
          {op}
        </button>
      ))}
    </div>
  )
}

export default Buttons