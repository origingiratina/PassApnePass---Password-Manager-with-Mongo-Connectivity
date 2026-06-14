import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [passwordArray, setpasswordArray] = useState([])

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/")
    let passwords = await req.json()
    console.log(passwords)
    setpasswordArray(passwords)
  }

  useEffect(() => {
    getPasswords()
  }, [])

  const ref = useRef();
  const passwordRef = useRef();

  const [visiblePasswords, setVisiblePasswords] = useState({})

  const togglePasswordVisibility = (id) => {
    setVisiblePasswords(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const showPassword = () => {
    if (ref.current.textContent === "visibility_off") {
      ref.current.textContent = "visibility"
      passwordRef.current.type = "password"
    } else {
      passwordRef.current.type = "text"
      ref.current.textContent = "visibility_off"
    }
  }

  const copyText = (text) => {
    toast('Copied to Clipboard', {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: false,
      draggable: true,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  const editPassword = (id) => {
    setform({...passwordArray.filter(i => i.id === id)[0], id: id})
    setpasswordArray(passwordArray.filter(item => item.id !== id))
  }

  const savePassword = async () => {
    if (form.site.length === 0 || form.username.length === 0 || form.password.length === 0) {
      alert("Fields can't be empty")
    } else {
      const newEntry = { ...form, id: uuidv4() }
      const updated = [...passwordArray, newEntry]
      await fetch("http://localhost:3000/", {method:"DELETE", headers:{"Content-Type":"application/json"},body: JSON.stringify({id: form.id})})
      setpasswordArray(updated)


      await fetch("http://localhost:3000/", {method:"POST", headers:{"Content-Type":"application/json"},body: JSON.stringify(newEntry)})
      // localStorage.setItem("passwords", JSON.stringify(updated))
      setform({ site: "", username: "", password: "" })
      toast('Password Saved', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: false,
        draggable: true,
        theme: "dark",
      });
    }
  }

  const deletePassword = async (id) => {
    let c = confirm("Do you really want to delete this password?")
    if (c) {
      const updated = passwordArray.filter(item => item.id !== id)
      setpasswordArray(updated)
      let res = await fetch("http://localhost:3000/", {method:"DELETE", headers:{"Content-Type":"application/json"},body: JSON.stringify({id})})
      // localStorage.setItem("passwords", JSON.stringify(updated))
      toast('Deleted Successfully', {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: false,
        draggable: true,
        theme: "dark",
      });
    }
  }

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      <div className="fixed inset-0 -z-10 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

      <div className="mycontainer min-h-[75vh] text-white">
        <h1 className="text-4xl font-bold text-center">
          Pass<span className='text-blue-400'>Apne</span>Pass
        </h1>
        <p className="text-center text-gray-300 mb-6">Your Personal Password Manager</p>
        <div className="flex flex-col gap-4 items-center">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder='Enter Website URL'
            type="text"
            name='site'
            id='site'
            className='border border-white/40 bg-white/10 rounded-full w-full px-4 py-2 outline-none focus:border-blue-400 placeholder-gray-400'
          />
          <div className='flex w-full flex-col md:flex-row gap-4'>
            <input
              value={form.username}
              onChange={handleChange}
              placeholder='Enter Username'
              type="text"
              name='username'
              id='username'
              className='border border-white/40 bg-white/10 rounded-full w-full px-4 py-2 outline-none focus:border-blue-400 placeholder-gray-400'
            />
            <div className="relative w-full">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder='Enter Password'
                type="password"
                name='password'
                id='password'
                className='border border-white/40 bg-white/10 rounded-full w-full px-4 py-2 pr-10 outline-none focus:border-blue-400 placeholder-gray-400'
              />
              <span
                ref={ref}
                className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-300 hover:text-white select-none"
                onClick={showPassword}
              >
                visibility
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className='flex items-center gap-1 px-5 py-2 rounded-full bg-blue-700 hover:bg-blue-500 transition-colors cursor-pointer font-medium'
          >
            <span className="material-symbols-outlined text-base">add</span>
            Add Password
          </button>
        </div>

        <div className="mt-10">
          <h2 className='font-bold text-2xl text-center pb-4'>Your Passwords</h2>
          {passwordArray.length === 0 && (
            <p className="text-center text-gray-400">You're yet to save any passwords</p>
          )}
          {passwordArray.length > 0 && (
            <div className="table-auto w-full overflow-auto rounded-md">
              <table className="table-auto w-full text-sm mb-5">
                <thead className='bg-blue-900'>
                  <tr>
                    <th className='py-3 px-4 text-left'>Site</th>
                    <th className='py-3 px-4 text-left'>Username</th>
                    <th className='py-3 px-4 text-left'>Password</th>
                    <th className='py-3 px-4 text-center'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {passwordArray.map((item, index) => (
                    <tr key={item.id} className={index % 2 === 0 ? 'bg-white/5' : 'bg-white/10'}>
                      <td className='py-2 px-4'>
                        <div className="flex items-center gap-2">
                          <a href={item.site} target='_blank' rel="noreferrer" className="hover:underline truncate max-w-150px">
                            {item.site}
                          </a>
                          <span
                            onClick={() => copyText(item.site)}
                            className="material-symbols-outlined text-base cursor-pointer text-gray-400 hover:text-white shrink-0"
                          >
                            content_copy
                          </span>
                        </div>
                      </td>
                      <td className='py-2 px-4'>
                        <div className="flex items-center gap-2">
                          <span className="truncate max-w-150px">{item.username}</span>
                          <span
                            onClick={() => copyText(item.username)}
                            className="material-symbols-outlined text-base cursor-pointer text-gray-400 hover:text-white shrink-0"
                          >
                            content_copy
                          </span>
                        </div>
                      </td>

                      <td className='py-2 px-4'>
                        <div className="flex items-center gap-2">
                          <span className="truncate max-w-150px">
                            {visiblePasswords[item.id] ? item.password : '•'.repeat(Math.min((item.password || '').length, 12))}</span>
                          <span
                            onClick={() => togglePasswordVisibility(item.id)}
                            className="material-symbols-outlined text-base cursor-pointer text-gray-400 hover:text-white shrink-0"
                          >
                            {visiblePasswords[item.id] ? 'visibility_off' : 'visibility'}
                          </span>
                          <span
                            onClick={() => copyText(item.password)}
                            className="material-symbols-outlined text-base cursor-pointer text-gray-400 hover:text-white shrink-0"
                          >
                            content_copy
                          </span>
                        </div>
                      </td>

                      <td className='py-2 px-4 text-center'>
                        <span
                          onClick={() => editPassword(item.id)}
                          className="material-symbols-outlined cursor-pointer mx-2 text-gray-300 hover:text-blue-400"
                          title="Edit"
                        >
                          edit
                        </span>
                        <span
                          onClick={() => deletePassword(item.id)}
                          className="material-symbols-outlined cursor-pointer mx-2 text-gray-300 hover:text-red-400"
                          title="Delete"
                        >
                          delete
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Manager
