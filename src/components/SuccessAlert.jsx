import React from 'react'

const SuccessAlert = ({msg}) => {
  return (
    <div>
        <div className="toast toast-top toast-center">
            
            <div className="alert alert-success">
              
               {msg==="loginPage" && <span>Login Successfully!!</span>}
               {msg==="singupPage" && <span> User Create Successfully!!</span>}
               {msg==="profileEditPage" && <span> Profile Edit Successfully!!</span>}
            </div>
        </div>
    </div>
  )
}

export default SuccessAlert