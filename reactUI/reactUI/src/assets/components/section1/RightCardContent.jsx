import React from 'react'

const RightCardContent = (props) => {
  return (
    <>
      <div className='absolute top-0 left-0 w-full h-full  p-8 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full w-10 h-10 flex items-center justify-center items-center font-semibold'>{props.id+1}</h2>
        <div>
          <p className='text-shadow-2xs text-xl leading-relaxed text-white mb-14'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eum, quisquam fuga accusantium voluptas reiciendis fugiat deserunt neque dolore culpa magnam!</p>
          <div className='flex justify-between'>
          <button style={{backgroundColor:props.color}} className=' text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
          <button  className=' text-white font-medium px-3 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
          </div>
        </div>
      </div> 
    </>
  )
}

export default RightCardContent
