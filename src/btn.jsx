import React from 'react'

const Btn = ({ onPlus, onPlus5, onMinus, onMinus5, onReset }) => {
  return (
    <div>
      <button onClick={onMinus5}>-5</button>
      <button onClick={onMinus}>-</button>
      <button onClick={onReset}>Reset</button>
      <button onClick={onPlus}>+</button>
      <button onClick={onPlus5}>+5</button>
    </div>
  )
}

export default Btn