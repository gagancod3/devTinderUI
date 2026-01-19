import React, { useState } from 'react'

const Login = () => {

  const [emailID, setEmailID] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginClick = async () => {
    // const res = async fetch('', emailID,password);
    console.log('handle fn called')
    const res = 'value';
    return res
  }


  return (
    <div className='min-h-screen flex items-center justify-center bg-base-200'>
      <div className="card card-border bg-base-300 w-96">
        {/* <h1 className="card-title m-auto p-1.5"></h1> */}
  <div className="card-body">
    <h2 className="card-title">Username</h2>
    <input className='input input-secondary input-lg' type="text" value={emailID}  onChange={(e) => setEmailID(e.target.value)}/>
      <h2 className="card-title">Password</h2>
    <input className='input input-secondary input-lg' type="text" value={password} onChange={(e) => setPassword(e.target.value)}/>

    <div className="card-actions justify-end">
      <button className="btn btn-primary m-auto" onClick={handleLoginClick}>Login</button>
    </div>
  </div>
</div>
    </div>
  )
}

export default Login