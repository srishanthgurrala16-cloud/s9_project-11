import React, { useState } from 'react';
const Registration = () => {
    const btnSubmitClick= () => {
        alert("Submit button is clicked")
    }
    const btnResetClick = () => {
        alert("Reset button is clicked")
    }
    const validateUsername = () => {
        if(username.length > 8){
            setStatus("valid")
        }else{
            setStatus("not valid") 
        
        }
    }       
    const [status, setStatus] = useState("not valid")
    const [username, setUsername] = useState("")
    return (
        <div>
            <table border="2">
                <tr>
                    <td>
                        <h5>Registration</h5>
                    </td>
                </tr>
                <tr>
                    <td>
                        <input type='text' width="15px" placeholder='Enter the username'
                        onChange={(e) => {
                            setUsername(e.target.value);
                            validateUsername();
                        }}
                        ></input>
                    </td>
                </tr>
                <tr>
                    <td>
                        <input type='password' width="15px" placeholder='Enter your password'></input>
                    </td>
                </tr>
                <tr>
                    <td>
                        <input type='password' width="15px" placeholder='conform your password'></input>
                    </td>
                </tr>
                <tr>
                    <td>
                        <input type='email' width="15px" placeholder='Enter the email id'></input>
                    </td>
                </tr>
                 <tr>
                    <td>
                        <h4>{username} ::: {status}</h4>
                    </td>
                </tr>

                <tr>
                    <td>
                        <button enabled onClick={btnSubmitClick}>Register</button> &nbsp;
                        <button onClick={btnResetClick}>cancel</button>
                    </td>
                </tr>
            </table>

        </div>
    )
}
export default Registration