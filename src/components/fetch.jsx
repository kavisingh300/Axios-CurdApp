



function FetchLearn() {
const FetchData = async () => {
//   const response = await fetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//  const data = await response.json()
//  console.log(data)
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });
};

  return (
    <>
    <h1 className='bg-red-100' >hello</h1>
    <button onClick={FetchData} >fetch data</button>
    
    </>
  )
}

export default FetchLearn;
