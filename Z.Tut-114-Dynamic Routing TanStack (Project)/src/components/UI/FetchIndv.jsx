import { useQuery } from "@tanstack/react-query";
import { fetchInvPost } from "../../Api";
import { useNavigate, useParams } from "react-router-dom";

export const FetchIndv = () => {
  const { id } = useParams(); // getting id from the url
  const navigate=useNavigate()



  // https://jsonplaceholder.typicode.com/posts/${id}
  const { data,isLoading,isError } = useQuery({
    queryKey: ["post",id], // useState
    queryFn: () => fetchInvPost(id), // useEffect with function
  });
  console.log(data);

  if (isLoading) return <div>Loading....</div>
  if(isError) return <div>Error loading post....</div>

  
  return (
    <>
      <div className="h-screen flex flex-col justify-center items-center">
        <h1 className="text-2xl font-bold text-blue-600">
          Individual Data Details
        </h1>

        <span className="text-xl font-semibold">
          {" "}
          <span>{data.id}. </span>
          {data.title}
        </span>
        <p>{data.body}</p>

        <button onClick={()=>navigate(-1)} className="border-2 bg-cyan-500 text-white p-2 rounded-2xl">
            Go Back
        </button>
      </div>
    </>
  );
};
