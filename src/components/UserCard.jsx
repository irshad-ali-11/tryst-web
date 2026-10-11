import axios from 'axios';
import React, { useState } from 'react'
import { BASE_URL } from '../utils/constants';
import { useDispatch } from 'react-redux';
import { removeUserFromFeed } from '../redux/slices/feedSlice';

const UserCard = ({user}) => {
  const [error,setError] = useState("");
  const dispatch = useDispatch();
    const {_id,firstName,lastName,about,photoUrl,age,gender } = user;
     const sendRequest = async(status,id)=>
        {
            try {
                const res = await axios.post(`${BASE_URL}/request/send/${status}/${id}`,
                  {},
                  {
                    withCredentials:true
                  }
                );
                console.log("send request res ");
                console.log(res?.data?.data)
                dispatch(removeUserFromFeed(id));
                
            } catch (error) {
                setError(error?.message);
                console.log(error)
            }
        }
  
  return user && (
    <div className="card bg-base-300 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    {photoUrl && <img
      src={photoUrl}
      alt="user photo"
      className="rounded-xl" />}
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{firstName} {lastName}</h2>
    <h3>{age} {gender}</h3>
    <p>{about}</p>
    <div className="card-actions flex justify-center m-2">
      <button className="btn btn-primary" onClick={()=>sendRequest("ignored",_id)}>
        Ignored
        </button>
      <button className="btn btn-secondary" onClick={()=>sendRequest("interested",_id)}>
        Interested
        </button>
    </div>
  </div>  
</div>
  )
}

export default UserCard