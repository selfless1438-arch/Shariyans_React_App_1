import React from 'react'

const CompleteTask = ({elem}) => {
    return (
        <div  className='shrink-0 h-full w-[340px] bg-green-400 p-5 rounded-xl '>
            <div className='flex justify-between items-center'>
                <h3 className='font-semibold bg-red-600 py-1 px-2  rounded'>{elem.category}</h3>
                <h4 className='font-semibold'>{elem.taskDate}</h4>
            </div>
            <div className='mt-5'>
                <h2 className='font-semibold mb-2 text-3xl'>{elem.taskTitle}</h2>
                <p className='font-medium'>{elem.taskDescription}</p>
                <div className='mt-2'>
                    <button className='w-full bg-green-500 rounded cursor-pointer font-semibold py-1 px-2 text-sm'>Complete</button>
                </div>
            </div>
        </div>
    )
}

export default CompleteTask
