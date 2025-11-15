

import React, { useState } from 'react';
import './todo.css';
const Todo = () => {
  const [todo, settodo] = useState([]);
  const [input, setinput] = useState('');

  function adddata(e) {
    setinput(e.target.value);
  }

//  action function  

  function action() {
    if (input.trim()) {
      settodo([...todo, input.trim()]);
      setinput('');
    }
  }

  // delete function

  function deleteitem(dindex) {
    settodo(todo.filter((_, index) => index !== dindex));
  }

  return (
    <div className='container'>
      <div className='main'>
        <h2>To Do List</h2>
        <div className='display'>
          <input
            type='text'
            placeholder='Add something...'
            value={input}
            onChange={adddata}
          />
          <button onClick={action}>Add</button>
        </div>

        <ul className='data'>
          {todo.map((todo, index) => (
            <li key={index} className='ruff'>
              {todo}
              <button onClick={() => deleteitem(index)}>X</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todo;