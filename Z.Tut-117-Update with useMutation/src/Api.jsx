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

// to delete the post
export const deletePost=(id)=>{
    try{
        return api.delete(`/posts/${id}`)
    }
    catch(e){
        console.log(e)
    }
}

// to update the post
export const updatePost=(id) =>{
    return api.patch(`/posts/${id}`,{title:"I have updated"})
}
