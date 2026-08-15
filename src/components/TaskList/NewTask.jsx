import React from 'react'

const NewTask = ({elem}) => {
  return (
        <div className='shrink-0 h-full w-[340px] bg-blue-400 p-5 rounded-xl '>
            <div className='flex justify-between items-center'>
                <h3 className='font-semibold bg-red-600 py-1 px-2  rounded'>{elem.category}</h3>
                <h4 className='font-semibold'>{elem.taskDate}</h4>
            </div>
            <div className='mt-5'>
                <h2 className='font-semibold mb-2 text-3xl'>{elem.taskTitle}</h2>
                <p className='font-medium'>{elem.taskDescription}</p><div className='flex justify-between mt-4'>
                    <button className='bg-green-500 rounded cursor-pointer font-semibold py-1 px-2 text-sm'>Accept Task</button>
                </div>
            </div>
        </div>
    )
}

export default NewTask
