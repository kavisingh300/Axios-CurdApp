import axios from "axios";
import { useState } from "react";

function LearningAxios() {
  const [users, setUsers] = useState([]);

  const [formDetails, setFormDetails] = useState({
    id: "",
    name: "",
    age: "",
    editMode: false,
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormDetails((prevDetails) => {
      return {
        ...prevDetails,
        [name]: value,
      };
    });
  };

  const fetchData = async () => {
    const response = await axios.get(
      "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users",
    );

    setUsers(response.data);
  };

  const postData = async () => {
    if (formDetails.name === "" || formDetails.age === "") {
      alert("Please fill all details");
      return;
    }

    // await axios({
    //   url: "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users",
    //   method: "post",
    //   data: formDetails,
    // });

    await axios.post(
      "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users",
      formDetails,
    );

    setFormDetails({
      id: "",
      name: "",
      age: "",
      editMode: false,
    });

    fetchData();
  };

  const editData = async () => {
    // await axios({
    //   url: `https://6a51ef4e78ecba6073e24d1f.mockapi.io/users/${formDetails.id}`,
    //   method: "put",
    //   data: formDetails,
    // });
    await axios.put(
      `https://6a51ef4e78ecba6073e24d1f.mockapi.io/users/${formDetails.id}`,
      formDetails,
    );

    setFormDetails({
      id: "",
      name: "",
      age: "",
      editMode: false,
    });

    fetchData();
  };

  const deleteUser = async (id) => {
    // await axios({
    //   url: `https://6a51ef4e78ecba6073e24d1f.mockapi.io/users/${id}`,
    //   method: 'delete',
    // })

    await axios.delete(
      `https://6a51ef4e78ecba6073e24d1f.mockapi.io/users/${id}`,
    );

    fetchData();
  };

  return (
    <div className="bg-amber-400 p-6 rounded-xl my-2">
      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          Axios CRUD App
        </h1>
        <button
          onClick={fetchData}
          className="bg-blue-500 text-white px-4 py-2 rounded mr-3"
        >
          Fetch Data
        </button>

        <br />
        <br />

        <input
          type="text"
          className="bg-white border-2 rounded p-2 mr-2"
          placeholder="Enter name"
          onChange={handleOnChange}
          name="name"
          value={formDetails.name}
        />

        <input
          type="number"
          placeholder="Enter age"
          className="bg-white border-2 rounded p-2 mr-2"
          onChange={handleOnChange}
          name="age"
          value={formDetails.age}
        />

        {formDetails.editMode ? (
          <button
            onClick={editData}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Save Data
          </button>
        ) : (
          <button
            onClick={postData}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Post Data
          </button>
        )}

        {users.map((user) => (
          <div key={user.id} className="mt-4 bg-white p-3 rounded">
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>

            <button
              onClick={() => setFormDetails({ ...user, editMode: true })}
              className="bg-green-500 text-white px-3 py-2 rounded mt-2 mr-2 "
            >
              Edit
            </button>
            <button
              onClick={() => deleteUser(user.id)}
              className="bg-red-500 text-white px-3 py-2 rounded mt-2 mr-2 "
            >
              delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LearningAxios;
// import axios from "axios";
// import { useState } from "react";

// function LearningAxios() {
//   const [users, setUsers] = useState([]);

//   const [formDetails, setFormDetails] = useState({
//     name: "",
//     age: "",
//     editMode: false,
//   });

//   const handleOnChange = (e) => {
//     const { name, value } = e.target;
//     setFormDetails((prevDetails) => {
//       return {
//         ...prevDetails,
//         [name]: value,
//       };
//     });
//   };
//   // console.log(formDetails)

//   const fetchData = async () => {
//     const response = await axios.get(
//       "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users",
//     );

//     setUsers(response.data);
//   };

//   const postData = async () => {
//     if (formDetails.name === "" || formDetails.age === "") {
//     alert("Please fill all details");
//      return;
//        }
//     const response = await axios({
//       url: "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users",
//       method: "post",
//       data: formDetails,

//       // data:{
//       //   name:'kavi',
//       //   age:'21'
//       // }
//     });
//     // const postData = async () => {
//       //   const response = await axios.post(
//         //     "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users",
//         //     {
//           //       name: "Kavi",
//           //       age: 22,
//           //     }
//           //   );
//           setFormDetails({
//             id:'',
//             name:'',
//             age:'',
//             editMode: false;
//           })
//           fetchData();
//   };

//   const editData = async () => {
//     const response = await axios({
//       url: "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users",
//       method: "put",
//       data: formDetails,
//       });
//       setFormDetails({
//             name:'',
//             age:'',
//             editMode:false,
//           })
//           fetchData();

//   return (
//     <div className="bg-amber-400 p-6 rounded-xl my-2">
//       <button
//         onClick={fetchData}
//         className="bg-blue-500 text-white px-4 py-2 rounded mr-3  "
//       >
//         Fetch Data
//       </button>

//       <br />

//       <input
//         type="text"
//         className="bg-white border-2 rounded grid-cols-2 gap-2 "
//         placeholder="enter name"
//         onChange={handleOnChange}
//         name="name"
//         value={formDetails.name}
//       />

//       <input
//         type="number"
//         placeholder="enter age"
//         className="bg-white border-2  "
//         onChange={handleOnChange}
//         name="age"
//         value={formDetails.age}
//       />

//       {formDetails.editMode ?  (
//         <button
//         onClick={editData}
//         className="bg-yellow-500 text-white px-4 py-2 rounded"
//       >
//         save Data
//       </button>

//       ):(<button
//         onClick={postData}
//         className="bg-green-500 text-white px-2 py-2 rounded"
//       >
//         Post Data
//       </button>) }

//       {users.map((user) => (
//         <div key={user.id} className="mt-4 bg-white p-3 rounded">
//           <p>Name: {user.name}</p>
//           <p>Age: {user.age}</p>
//           <button
//           onClick={()=> setFormDetails({ ...user, editMode: true })}
//           className="bg-green-500
//            text-white px-2 py-2 rounded
//            flex-row-reverse ">
//             edit
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default LearningAxios;

// import axios from "axios";
// import { useState } from "react";

// function LearningAxios() {
//   const [users, setUsers] = useState([]);

//   const fetchData = async () => {
//     const response = await axios.get(
//       "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users"
//     );
//     setUsers(response.data);
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 flex flex-col items-center py-10">
//       <button
//         onClick={fetchData}
//         className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg transition duration-300"
//       >
//         Fetch Data
//       </button>

//       <div className="mt-8 w-full max-w-3xl">
//         {users.map((userDetails) => (
//           <div
//             key={userDetails.id}
//             className="bg-white rounded-xl shadow-md p-5 mb-4 hover:shadow-xl transition duration-300"
//           >
//             <h2 className="text-xl font-bold text-gray-800">
//               {userDetails.name}
//             </h2>

//             <p className="text-gray-600 mt-2">
//               <span className="font-semibold">Age:</span> {userDetails.age}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default LearningAxios;

// HTTP Method	Shorthand Syntax
// GET	axios.get(url)
// POST	axios.post(url, data)
// PUT	axios.put(url, data)
// PATCH	axios.patch(url, data)
// DELETE	axios.delete(url)
// HEAD	axios.head(url)
// OPTIONS	axios.options(url)

//get
// const response = await axios.get(
//   "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users"
// );

// setUsers(response.data);

//post
// await axios.post(
//   "https://6a51ef4e78ecba6073e24d1f.mockapi.io/users",
//   formDetails
// );

//
// await axios({
//   url: "...",
//   method: "post",
//   data: formDetails,
// });

//put
// await axios.put(
//   `https://6a51ef4e78ecba6073e24d1f.mockapi.io/users/${formDetails.id}`,
//   formDetails
// );

//patch
// await axios.patch(
//   `https://6a51ef4e78ecba6073e24d1f.mockapi.io/users/${id}`,
//   {
//     age: 25,
//   }
// );

//delete
// await axios.delete(
//   `https://6a51ef4e78ecba6073e24d1f.mockapi.io/users/${id}`
// );
