import { useState } from 'react'
import './App.css'

function App() {
  const [isHighlighted, setIsHighlighted] = useState(false);

  return (
    <div style = {{ padding: '20px'}}>
      <button onClick = {() => setIsHighlighted(!isHighlighted)}>
        Toggle Highlight
      </button>

      <p className = {isHighlighted ? 'highlight' : ''}>
        This text will be highlighted when the button is clicked.
      </p>
    </div>
  )
} 
export default App