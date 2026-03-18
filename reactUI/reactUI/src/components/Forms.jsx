import React from 'react'

const Forms = () => {

  const submitHandler = (e) => {
    alert('Form submitted');
  }
  return (
    <div>
      <form onSubmit={(e) => {submitHandler(e)}}> 
      <input type="text" placeholder='Enter your name'/>
      <button>Submit</button>
      </form>
    </div>
  )
}

export default Forms
