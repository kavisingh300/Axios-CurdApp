import axios from "axios"

function AxiosDeep(){

    const config = {
        baseURL:'https://jsonplaceholder.typicode.com',
        url:'/users',
        headers:{
             Accept: 'application/json',
             Authority: 'bearer lakshvjfv'    
        },
        timeout: '10000', //ms
        params:{
            name: 'kavi',
            age:'21'

        }
    }
    const fetchData = async ()=>{
      const response = await axios(config)
      console.log(response)
    }
    
    return(
        <div>
            <button onClick={fetchData} >h</button>
        </div>
    )
}
export default AxiosDeep;


// const fetchData = async () => {
//   try {
//     const response = await axios.get(
//       "https://jsonplaceholder.typicode.com/users"
//     );
//     console.log(response.data);
//   } catch (err) {
//     console.log(err);
//   }
// };