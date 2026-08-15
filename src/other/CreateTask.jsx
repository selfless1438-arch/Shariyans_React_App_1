import React from 'react'

const CreateTask = () => {
    return (
        <div>
            <form className='mt-10 rounded-2xl  flex bg-[#1C1C1C] items-start justify-between flex-wrap '>

                <div className='w-1/2 p-7'>
                    <div className='mb-4'>
                        <h3 className='font-semibold text-xl text-gray-300 mb-1'>Task Title</h3>
                        <input className='outline-none border-2 border-gray-400 placeholder:text-gray-400 font-semibold  rounded-lg py-2 px-3 w-full ' type="text" placeholder='Make a ui' />
                    </div>
                    <div className='mb-4'>
                        <h3 className='font-semibold text-xl text-gray-300 mb-1'>Date</h3>
                        <input className='outline-none border-2 border-gray-400 placeholder:text-gray-400 font-semibold  rounded-lg py-2 px-3 w-full ' type="date" />
                    </div>
                    <div className='mb-4'>
                        <h3 className='font-semibold text-xl text-gray-300 mb-1'>Assing To</h3>
                        <input className='outline-none border-2 border-gray-400 placeholder:text-gray-400 font-semibold  rounded-lg py-2 px-3 w-full ' type="text" placeholder='Employee Name' />
                    </div>
                    <div className='mb-4'>
                        <h3 className='font-semibold text-xl text-gray-300 mb-1'>Category</h3>
                        <input className='outline-none border-2 border-gray-400 placeholder:text-gray-400 font-semibold  rounded-lg py-2 px-3 w-full ' type="text" placeholder='desing,dev , etc' />
                    </div>

                </div>

                <div className='w-1/2 p-7'>
                    <div className='mb-4'>
                        <h3 className='font-semibold text-xl text-gray-300 mb-1'>Description</h3>
                        <textarea cols="30" rows="10" className='outline-none border-2 border-gray-400 placeholder:text-gray-400 font-semibold  rounded-lg py-2 px-3 w-full'></textarea>
                    </div>
                    <button className='w-full bg-emerald-500 hover:bg-emerald-600 p-3 font-semibold text-xl rounded-lg cursor-pointer'>Create Task</button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask
