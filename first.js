 import React, {use, useState} from "react";
 import ReactDOM from "react-dom/client";
 import App from "./App";

const arr = [0,1,2,3]

function Dpp(){

//  18th lecture ka

const [language,setLanguage] = useState(["TS","JS","JAVA"])
// language ke andar array de deta hun

function handleClick(){
    setLanguage(["C++",...language]);
    //new array mein C++ daalo and then purane ko split kar do
}

return(
    <>
    <div style={{display:"flex", justifyContent:"center",gap:"20px",margin:"50px"}} >
        {
            language.map((value,index)=><App key={value} value={value}></App>)
            // key ko value hi dia because ye khub be khud uniques hai
        }
    </div>
    <br></br>
    <br></br>
    <br></br>
    <br></br>
    <button onClick={handleClick}>Add Language</button>

    </>
)









// return(
//     <>
//     {arr.map((value)=><App key={value}></App>)}
//     </>
// )

 }

 ReactDOM.createRoot(document.getElementById('root')).render(<Dpp></Dpp>)