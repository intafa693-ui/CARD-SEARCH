import React from 'react'

const SearchInput = ({inputChange,input}) => {
  
  return (
    <div className='min-h-fit pb-5 '>
      <input onChange={inputChange} value={input} className='py-3 px-2  outline-none w-96 rounded-tl-md rounded-bl-md text-2xl font-semibold bg-gray-200  ' type="text" placeholder='Search Pokemonn' />

      {/* <button onClick={searchPokemon} className='text-2xl font-bold py-3 px-5 bg-blue-400 rounded-tr-md rounded-br-md cursor-pointer hover:bg-blue-500 text-gray-200'>Search</button> */}
    </div>
  )
}

export default SearchInput
