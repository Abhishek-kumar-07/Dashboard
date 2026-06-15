// import React, { useState } from "react";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const submitHandler = (e) => {
//     e.preventDefault();

//     console.log("Email:", email);
//     console.log("Password:", password);

//     setEmail("");
//     setPassword("");
//   };

//   return (
//     <div className="flex h-screen w-screen items-center justify-center bg-gray-900">
//       <div className="w-100 border-2 border-emerald-500 rounded-2xl p-8 shadow-lg">
//         <h1 className="text-3xl text-white text-center font-bold mb-8">
//           Login
//         </h1>

//         <form
//           onSubmit={submitHandler}
//           className="flex flex-col gap-4"
//         >
//           <input
//             type="email"
//             placeholder="Enter your Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="outline-none bg-transparent border-2 border-emerald-500 text-white py-3 px-5 rounded-full"
//             required
//           />

//           <input
//             type="password"
//             placeholder="Enter your Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="outline-none bg-transparent border-2 border-emerald-500 text-white py-3 px-5 rounded-full"
//             required
//           />

//           <button
//             type="submit"
//             className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-full font-semibold transition"
//           >
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;


import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }


  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 rounded-xl border-emerald-600 p-20'>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col items-center justify-center'
            >
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                required 
                className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400' type="email" placeholder='Enter your email' 
                />
                <input
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                required 
                className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-gray-400' type="password" placeholder='Enter password' />
                <button className='mt-7 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full placeholder:text-white'>Log in</button>
            </form>
        </div>
    </div>
  )
}

export default Login