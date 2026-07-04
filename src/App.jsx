import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_ +=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }
    setPassword(pass)

  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 20);
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed])

  return (
    <>
      <div className='w-fit mx-auto shadow-md rounded-lg px-8 py-3 my-20  bg-gray-800 text-orange-500'>
        <h1 className='text-white p-4 text-center text-3xl font-bold my-3'>Password Generator</h1>
        <div className='flex w-2xl text-2xl  overflow-hidden justify-center items-center'>
          <input
            type="text"
            value={password}
            className='outline-none w-full  text-gray-500 px-4 bg-white rounded-l-2xl py-3'
            placeholder='Password'
            readOnly
            ref={passwordRef}
          />
          <button className='outline-none bg-blue-700 rounded-r-2xl cursor-pointer hover:bg-blue-900 text-white px-4 py-3 shrink-0 '
            onClick={copyPasswordToClipboard}>
            Copy</button>
        </div>
        <div className='flex justify-center items-center gap-14 py-6 text-2xl'>
          <div className='flex gap-2 justify-center items-center'>
            <input
              type="range"
              min={6}
              max={20}
              value={length}
              className='cursor-pointer'
              onChange={(e) => { setLength(e.target.value) }}
            />
            <label htmlFor="password length">Length: {length}</label>
          </div>
          <div className='flex gap-2 justify-center items-center'>
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              onChange={() => {
                setNumberAllowed((prev) => !prev)
              }
              }
            />
            <label htmlFor="number input">Number</label>
          </div>
          <div className='flex gap-2 justify-center items-center'>
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              onChange={() => {
                setCharAllowed((prev) => !prev)
              }
              }
            />
            <label htmlFor="special characters">Character</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
