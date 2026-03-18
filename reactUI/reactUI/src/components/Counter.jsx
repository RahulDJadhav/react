import React from 'react'
import { useState } from 'react'
import styles from './Counter.module.css'

const Counter = () => {

  const [num, setNum] = useState(0);

  // const increase = () =>{
  //   setNum(num + 1);
  // }
  // const decrease = () =>{
  //   setNum(num - 1);
  //   if(num <= 0){
  //     setNum(0);
  //   }
  // }

  const btnClicked = () => {
    setNum(prev => prev + 1);
  }
  return (
    <>
    <div className={styles.counter}>
      <h1>{num}</h1>
      {/* <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button> */}
      <button onClick={btnClicked}>Click</button>
    </div>
    </>
  )
}

export default Counter
