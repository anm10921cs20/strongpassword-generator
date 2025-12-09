import { useState } from "react"
import './App.css'


const Generator = () => {
    const [length, setLength] = useState(8);
    const [includeUpperCase, setIncludeUpperCase] = useState(true)
    const [includeLowerCase, setIncludeLowerCase] = useState(true)
    const [includeNumberCase, setIncludeNumberCase] = useState(true)
    const [includeSymbolCase, setIncludeSymbolCase] = useState(true)
    const [Password, setPassword] = useState("");
    const [show, setShow] = useState('')

    const copyPassword = () => {
        navigator.clipboard.writeText(Password)
        setShow("password Copied")
        var counter = 3;
        var interval = setInterval(()=>{
            counter--;
            if(counter < 0)
            {
                clearInterval(interval)
                  setShow("")
            }
        },1000)
    }

    const generateButton = () => {
        var charset = "";
        if (includeUpperCase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (includeLowerCase) charset += "abcdefghijklmnopqrstuvwxyz";
        if (includeNumberCase) charset += "0123456789";
        if (includeSymbolCase) charset += "!@#$%^&*-=_";

        var generatePassword = "";
        for (var i = 0; i < length; i++) {
            var generaterandom = Math.floor(Math.random() * charset.length);
            console.log(generaterandom);

            generatePassword += charset[generaterandom];
           
            setPassword(generatePassword)

            setShow("Password Generate Successfully")

             var counter = 3;
        var interval = setInterval(()=>{
            counter--;
            if(counter < 0)
            {
                clearInterval(interval)
                  setShow("")
            }
        },1000)

        }

    }


    return (
        <div>
            {show && <div className="show"> {show}</div>}
            <div className='main-container'>
                <h1>Strong Password Generator</h1>
                <div className='input-container'>
                    <label htmlFor="length">Password Length</label>
                    <input type="number" id="length" value={length} onChange={e => setLength(parseInt(e.target.value))} />
                </div>
                <div className='upper'>
                    <input type="checkbox" id="uppercase" checked={includeUpperCase} onChange={e => setIncludeUpperCase(e.target.checked)} />
                    <label htmlFor="uppercase">Include UpperCase</label>
                </div>
                <div className='lower'>
                    <input type="checkbox" id="lowercase" checked={includeLowerCase} onChange={e => setIncludeLowerCase(e.target.checked)} />
                    <label htmlFor="lowercase">Include LowerCase</label>
                </div>
                <div className='number'>
                    <input type="checkbox" id="numbercase" checked={includeNumberCase} onChange={e => setIncludeNumberCase(e.target.checked)} />
                    <label htmlFor="numbercase">Include Numbers</label>
                </div>
                <div className='symbol'>
                    <input type="checkbox" id="symbolcase" checked={includeSymbolCase} onChange={e => setIncludeSymbolCase(e.target.checked)} />
                    <label htmlFor="symbolcase">Include Symbol</label>
                </div>

                <button className='gebtn' onClick={generateButton}>Generate Password</button>
                <div className='password-input'>
                    <input type="text" id='input-password' value={Password} placeholder="Click Genarate Button" readOnly />
                    <button onClick={copyPassword}>Copy</button>
                </div>
            </div>
        </div>
    )
}

export default Generator
