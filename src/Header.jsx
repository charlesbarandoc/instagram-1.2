import { useState } from "react";
import axios from 'axios';

function Header(){

    
    const [inputData, setInputData] = useState({username:'', location:''});
    const [openPost, setOpenPost] = useState(false);

    function handleOpenForm(){
        if (openPost == false){
            setOpenPost(true) 
        }
        else {
            setOpenPost(false)
        }
    }

    function handleSubmit(event){
        event.preventDefault()

        axios.post("https://jsonplaceholder.typicode.com/users", inputData)
        .then(res => {
            alert("Post Added Successfully");
            console.log(res)
        }).catch(err => console.log(err));
    }

    return(
        <div> 
            <div className="flex justify-center ">
                <h1 className='text-6xl font-[billabong] mt-2 mr-52'>Javagram</h1>
                <button className="rounded-xl border-3 w-10 h-10  mr-2 mt-5 text-2xl pb-1 font-medium" onClick={handleOpenForm}>+</button>
                {/* <img className="rounded-full w-18" src="https://encrypted-tbn1.gstatic.com/licensed-image?q=tbn:ANd9GcR1bKCaMbjZ2FbETEc79l5swEhEwRSV_zQELX-uXdY3ERPhxsW_xWnaV4zdftN6yQmmVo4qh1zF-yDfKjs1kWd9_QAYGoWnfGUX4cCx7QgdR4wgicQsj38ShN7jJgsIIN-OXdwYuIGaguw" alt="user profile" /> */}
                <img className="w-9 h-9 mt-5.5 ml-3" src="/src/assets/loupe.png" alt="search button" />
            </div>

            { openPost && 
                    <div className="flex flex-col w-60 m-auto bg-white p-4 rounded-2xl openpost border-2">
                        <form onSubmit={handleSubmit}>
                            <label>URL:</label>
                            <input className="border mx-2 p-1 rounded-xs" type="text" />

                            <label >ID:</label>
                            <input className="border mx-2  p-1 rounded-xs" type="number" />

                            <label>Username:</label>
                            <input className="border mx-2  p-1 rounded-xs" type="text" onChange={e=>setInputData({...inputData, username: e.target.value})}/>

                            <label>Location:</label>
                            <input className="border mx-2  p-1 rounded-xs" type="text"  onChange={e=>setInputData({...inputData, location: e.target.value})}/>
                            
                            <label>Caption:</label>
                            <input className="border mx-2  p-1 rounded-xs" type="text" />
                            <button className="bg-blue-700 rounded h-8 w-16 font-bold text-white font-[sans-bold] m-auto mt-2 p-1">Post</button>
                        </form>
                    </div>
                }

        </div>  
    )

    
}
export default Header