import { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString())
  const [date, setDate] = useState(new Date().toLocaleDateString())

  useEffect(() => {
    const timeout = setInterval(() => {
      setTime(new Date().toLocaleTimeString())
      setDate(new Date().toLocaleDateString())
    }, 1000)

    return () => clearInterval(timeout)
  }, [])

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="card text-center shadow-lg p-4" style={{ width: "380px", borderRadius: "20px" }}>
        
        <h1 className="fw-bold text-warning mb-4">⏰ Digital Clock</h1>
        
        <div className="mb-4">
          <h4 className="text-info">Time</h4>
          <h2 className="fw-bold display-5 text-secondary">{time}</h2>
        </div>

        <div>
          <h4 className="text-info">Date</h4>
          <h3 className="fw-semibold text-secondary">{date}</h3>
        </div>
      </div>
    </div>
  )
}

export default App
