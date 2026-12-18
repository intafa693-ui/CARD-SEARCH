
const Card = ({pokemone,data,loading,notFound}) => {

    
  if(loading){
      return <div className="text-2xl font-bold">
        <h1>Loading...</h1>
      </div>
    }

    if(notFound){
      return <div className="text-2xl font-bold">
           <h1>{notFound.message}</h1>
      </div>
    }
    
  return (
    <div className='flex flex-wrap  justify-center '>

     
      {data?.map((value)=>
         <div className="h-80 w-80 mx-2 my-2 bg-gray-300 rounded-xl cursor-pointer hover:bg-gray-500 hover:scale-95 " key={value.id}>
          
          <div className="flex ml-25 py-2">
          <img className="h-30 w-30" src={value.sprites.other.dream_world.front_default} alt="" />
          </div>
           <h1 className="text-center text-2xl font-bold">{value.name}</h1>

           <div className="flex space-x-7 flex-wrap ml-17 py-2 text-lg font-semibold">
           <h1 className="py-2">Height:{value.height}</h1>
           <h1 className="py-2">weight:{value.weight}</h1>
           <h1 className="py-2">Speed:{value.stats[5].base_stat}</h1>
           <h1 className="py-2">Experience:{value.base_experience}</h1>
          </div>
        </div>
      )}

     </div>
  )
}

export default Card
