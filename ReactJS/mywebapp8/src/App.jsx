import { useState } from 'react'

function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={darkMode ? "dark" : "light"}>
      <div className="container">
        <h1>{darkMode ? "Dark Mode" : "Light Mode"}</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          Toggle Theme
        </button>
      </div>
    </div>
  )
}

export default App
