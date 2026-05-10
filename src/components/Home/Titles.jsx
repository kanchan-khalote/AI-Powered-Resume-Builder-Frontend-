import React from 'react'

const Titles = ({title,description}) => {
  return (
    <div>
      <div className='text-center mt-6 text-slate-700'>
        <h2 className='text-center mt-6 text-slate-700'>
            <b>{title}</b>
        </h2>
        <p className='text-center mt-6 text-slate-700'>{description}

        </p>
      
    </div>
    </div>
  )
}

export default Titles
