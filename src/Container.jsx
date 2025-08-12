import React, {useEffect, useState} from 'react';
import axios from 'axios';

function Container(){

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)


    const fetchUsers = async () => {
        try {   
            const response = await axios.get("https://jsonplaceholder.typicode.com/users")
            setUsers(response.data)
            setLoading(false)
            console.log(response)

        } catch(error){
            console.log(error)
        }
    } 



    useEffect(() =>{
        setTimeout(()=> {
            fetchUsers()
        },1000)
    },[])
    
    return(
            <div>



                {loading ? (
                    
                    <div role="status" className="max-w-sm max-h-sm animate-pulse justify-center flex-col m-auto mt-8">
                        <div>
                        <div class="flex items-center mt-4">
                        <svg class="w-15 h-15 me-3 text-gray-200 dark:text-gray-700" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 0a10 10 0 1 0 10 10A10.011 10.011 0 0 0 10 0Zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm0 13a8.949 8.949 0 0 1-4.951-1.488A3.987 3.987 0 0 1 9 13h2a3.987 3.987 0 0 1 3.951 3.512A8.949 8.949 0 0 1 10 18Z"/>
                        </svg>
                        <div>
                            <div class="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-32 mb-2"></div>
                            <div class="w-48 h-2 bg-gray-200 rounded-full dark:bg-gray-700"></div>
                        </div>
                        </div>
                        <svg className="w-100 h-100 text-gray-300 dark:text-gray-600" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 18">
                            <path d="M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z"/>
                        </svg>
                        <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-52 mb-4"></div>
                        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[460px] mb-2.5"></div>
                        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 mb-2.5"></div>
                        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[430px] mb-2.5"></div>
                        <span className="sr-only">Loading...</span>
                        </div>

                    </div>


                ):(


                    <div  className="flex justify-center content-center">
                        <ul className="">
                            {users.map((user) =>
                                <li key={user.id}>
                                    <div className="flex justify-center mb-4 mt-5">
                                        <img className="rounded-full w-14 mr-2" src='./src/assets/user.png'/>
                                        <div className="font-bold  font-[sans-bold] mt-3 mr-50" >{user.username}
                                            <span>
                                                <p className="font-light -mt-1.5 text-neutral-600 ">{user.address.city}</p>
                                            </span>
                                        </div>
                                        
                                        <button className="bg-green-600 rounded h-8 w-16 font-bold text-white font-[sans-bold] mt-3 mr-2">Edit</button>
                                        <button className="bg-red-600 rounded h-8 w-16 font-bold text-white font-[sans-bold] mt-3">Delete</button>
                                    </div>
                                    <div>
                                        <div className='bg-gray-200 w-130 h-140 rounded-2xl m-auto'></div>
                                    </div>
                                    <div className="mt-2">
                                        <div className="font-[sans] font-bold flex ml-6">{user.username} <span><p className="ml-1 font-light">lorem ipsum dolor sit amet</p></span></div>
                                    </div> 
                                </li>
                            )}
                        </ul>
                    </div>
                )}

            </div>

)
}
export default Container

// onClick={() => handleRemovePost(index)}