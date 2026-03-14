import React from 'react'

const NewGameButton = ({ onClick }) => {
  return (
    <button onClick={onClick} className='text-black font-bold py-2 w-50 rounded border border-white bg-[#11b5e5] cursor-pointer hover:bg-[#0ea1cc] transition-colors'>
      New Game
    </button>
  )
}

export default NewGameButton