import React from 'react'

const ResultPanel = ({ isWon }) => {
  return (
    <div className={`${isWon ? 'bg-green-400' : 'bg-red-500'} max-w-100 text-center py-4 w-full rounded`}>
      <h2 className='text-xl font-bold'>{isWon ? 'You win!' : 'Game Over!'}</h2>
      <span>{isWon ? 'Well done! 🎉' : 'You are a looser! You should code with Assembly'}</span>
    </div>
  )
}

export default ResultPanel