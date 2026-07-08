import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <header>
        <h1>Madan Frontend</h1>
      </header>
      <main>
        <p>Welcome to Madan Frontend Application</p>
        <div>
          <button onClick={() => setCount(count + 1)}>
            Count: {count}
          </button>
        </div>
      </main>
      <footer>
        <p>&copy; 2024 Madan Frontend. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
