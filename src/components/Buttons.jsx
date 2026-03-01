function Buttons({ operation, setOperation }) {

  const operations = ["+", "-", "*", "/"]

  return (
    <div className="mb-3">
      {operations.map((op) => (
        <button
          key={op}
          type="button"
          className={
            operation === op
              ? "btn btn-success m-2 shadow fw-bold"
              : "btn btn-outline-success m-2"
          }
          onClick={() => setOperation(op)}
        >
          {op}
        </button>
      ))}
    </div>
  )
}

export default Buttons