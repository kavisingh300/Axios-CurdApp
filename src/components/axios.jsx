import axios from 'axios'


function AxiosLearn(){
    const fetchData = async ()=>{
        const data = await axios.get('https://jsonplaceholder.typicode.com/users')
        console.log(data)
    }
    return(
    <>
    <h1 className='bg-red-100' >hello</h1>
    <button onClick={fetchData} >fetch data</button>
    
    </>
  )
}
export default AxiosLearn;