import axios from "axios";

const api=axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"
})

// to fetch the individual data
export const fetchInvPost=async(id)=>{
    try{
        const res=await api.get(`/posts/${id}`)
        return res.data
    }
    catch(e){
        console.log(e)
    }
}

// pagination
