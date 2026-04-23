import React, { useState } from 'react'
import './expense.css'
import { Router } from 'react-router-dom'
function Expense() {
  const [total,setTotal]=  useState("")
  const [budget , setBudget] = useState("0")
  const [cost  , setCost] = useState("")
  const [expenses  , setExpenses] = useState("0")
  const [balance , setBalance] = useState("0")
  const [product , setProduct] = useState("")
  const [todos , setTodos] = useState([])
  const TotalBudget = () => {
    setBudget(total)
    setTotal("")
  }
  const SetProduct = () =>{
   const amount = Number(cost);
   const newexpense = Number(expenses)+ amount
   setExpenses(newexpense)
   setBalance(budget-newexpense)
   setCost("")
   setProduct("")

   const newitem  = {
      name: product,
      price : Number(cost)
    }
    setTodos([...todos , newitem])

    if(product === "" && cost === "") {
      alert("PLz Fill the field")
    }
  }
  
  const del = (index) => {
    const del = todos.filter((_,i) => i !== index);
    setTodos(del)
  }

  return (
    <div className="container">

      {/* HEADER */}
      <header className="header">
        <h1>Expense Tracker</h1>
      </header>

      {/* TOP CARDS */}
      <div className="top-section">

        {/* Budget Card */}
        <div className="card">
          <h3>Budget</h3>
          <input type="number"
           placeholder="Enter Budget"
           value={total} 
           onChange={(e)=>setTotal(e.target.value)}
           spellCheck="false"/>
          <button onClick={TotalBudget}>Set Budget</button>
        </div>

        {/* Expense Card */}
        <div className="card">
          <h3>Expenses</h3>
          <input type="text" 
          placeholder="Enter Title of Product"
          value={product}
          onChange={(e)=>setProduct(e.target.value)}
         />
          <input type="number"
           placeholder="Enter Cost of Product"
           value={cost}
           onChange={(e)=>setCost(e.target.value)} />
          <button onClick={SetProduct}>Check Amount</button>
        </div>

      </div>

      {/* SUMMARY */}
      <div className="summary">
        <div>
          <p>Total Budget</p>
          <h4>{budget}</h4>
        </div>
        <div>
          <p>Expenses</p>
          <h4>{expenses}</h4>
        </div>
        <div>
          <p>Balance</p>
          <h4>{balance}</h4>
        </div>
      </div>

      {/* EXPENSE LIST */}
      <div className="list">
        <h3>Expense List</h3>
        <div className='upper'>
        <ul className='listing'> {todos.map((todo, index)=> 
         <li key={index}>{todo.name}-------Rs = {todo.price}<button onClick={()=>del(index)}><i class="fa-solid fa-trash"></i></button></li>)}
        </ul>
        </div>
      </div>

    </div>
  )
}

export default Expense
