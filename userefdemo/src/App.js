import logo from './logo.svg';
import './App.css';
import { useEffect, useRef, useState } from 'react';

function App() {
  // const [count, setcount] = useState(0)
  const count = useRef(0)
  const name = useRef('')
  useEffect(()=>{
    count.current = count+1
  })
  const handleButton = ()=>{
    alert(name.current.value)
  }
  return (
    <div className="App">
        <h1>{count.current}</h1>

        <input type='text' ref={name}/>
        <button onClick={handleButton}>click</button>
    </div>
  );
}

export default App;
