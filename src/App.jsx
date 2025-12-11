import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const App = () => {
  const [task, setTask] = useState("")
  const [pending, Setpending] = useState([])

  const addPending = () => {
    if (task.trim() === "") return;
    Setpending([...pending, task]);
    setTask("");
  };

  const deletePending = (index) => {
    Setpending(pending.filter((_, idx) => idx !== index));
  };

  // 

  const [time, setTime] = useState("");

  useEffect(() => {
    const intervals = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(intervals);
  }, [])


  return (
    <div className='flex flex-col'>
      <p className='text-3xl bg-red-100'>hi ranjan</p>
      {/* ✅ React Mini Project — Basic Todo List */}

      <h1>Add ur pendings!</h1>

      <input type="text"
      value={task}
      onChange= {(e) => setTask(e.target.value)}
      placeholder='Enter your pendings'
      className='text-xl'
      />
      <button onClick={addPending}>Add</button>

      <ul>
        {pending.length === 0 ? (
          <p>No pendings found!</p>
        ) : (
          pending.map((item, index) => (
            <li key={index}>
              {item}{" "}
              <button onClick={() => deletePending(index)}>Delete</button>
            </li>
          ))
        )}
      </ul>

      {/* useEffect */}

      <p>{time}</p>
    </div>
  )
}

export default App
