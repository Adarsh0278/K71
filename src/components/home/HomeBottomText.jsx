import React from 'react'

function HomeBottomText() {
  return (
    <div className='flex justify-center gap-20 font-[font-2] text-[4vw]  lg:text-[5.5vw] text-center mb-10 lg:mb-5 uppercase leading-[6vw] lg:leading-[4vw]'>
        <div className='border-3 px-10 py-5 border-white rounded-full '> 
            projects
        </div>
        <div className='border-3 px-10 py-5  border-white rounded-full ' >
            agency
        </div>

    </div>
  )
}

export default HomeBottomText