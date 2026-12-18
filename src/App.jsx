import { useEffect, useState } from "react"
import Card from "./components/Card"
import SearchInput from "./components/SearchInput"
const App = () => {
  const [pokemone, setPokemone] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(null)
  
  const API='https://pokeapi.co/api/v2/pokemon?limit=24'

  const getData= async ()=>{

    try{

      const firstCall= await fetch(API).then((response)=>response.json())
   
      
      const secondCall=  firstCall.results.map( async (value)=>{
       

       const data= await  fetch(value.url).then((response)=>response.json())

         return data

       })

       const allData= await Promise.all(secondCall)
      
       setPokemone(allData)
       setLoading(false)
      
    }catch(error){
       console.log(error)
       setLoading(false)
       setNotFound(error)
    }

  }

  
   
    useEffect(()=>{
        getData()
        
    },[]) 

   
 
  const inputChange= (e)=>{
    setInput(e.target.value)
    
  }
     
 
  const data= pokemone.filter((value)=>value.name.toLowerCase().includes(input.toLowerCase()))
  
  
  
  return (
    <div className="min-h-fit flex flex-col items-center py-10 bg-gray-100 ">
     <SearchInput inputChange={inputChange} input={input}  />
     <Card loading={loading} notFound={notFound}  data={data} pokemone={pokemone} getData={getData}  setPokemone={setPokemone}/>
    </div>
  )
}

export default App
