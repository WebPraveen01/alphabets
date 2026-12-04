
import './App.css'
import { useState ,useEffect } from 'react'
function App() {
  const [output, setOutput] = useState('')
  const alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
     
      const handleBackspace = () => {
    setOutput(prev => prev.slice(0, -1))
  }

  const handleKeyDown = (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      return
    }

    if (/^[a-zA-Z]$/.test(event.key)) {
      setOutput(prev => prev + event.key.toUpperCase())
    }

    if (event.key === 'Backspace') {
      setOutput(prev => prev.slice(0, -1))
    }
  }
   
      useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])
  return (
    <div className="container">
      <h1>Alphabet Buttons</h1>
      <p>Click letters(or use your keyboard) to build text.</p>
      <input
        type="text"
        name="username"
        className="output"
        value={output}
        onChange={(event) => setOutput(event.target.value.toUpperCase())}
        placeholder="Your text will appear here..."
        aria-label="Your text"
      />
      <div className="keyboard">
        {alphabets.map((letter) => (
          <button className="key" key={letter} onClick={() => setOutput((prev) => prev + letter)}>
            {letter}
          </button>
        ))}
        <button className="key" onClick={handleBackspace}>Backspace</button>
      </div>
    </div>
  )
}

export default App
