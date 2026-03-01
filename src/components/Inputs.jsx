function Inputs({ a, b, setA, setB }) {

  return (
    <div className="row mb-3">
      <div className="col">
        <input 
          type="number" 
          className="form-control"
          value={a}
          onChange={(e) => setA(Number(e.target.value))}
        />
      </div>

      <div className="col">
        <input 
          type="number" 
          className="form-control"
          value={b}
          onChange={(e) => setB(Number(e.target.value))}
        />
      </div>
    </div>
  )
}

export default Inputs