import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { deletePost, updatePost } from "../Api";

export const FetchNewMethod = () => {
  const [pageNumber, setPageNumber] = useState(0);
  const queryClient=useQueryClient()

  const getPostsData = async (pageNumber) => {
    try {
      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/posts?_start=${pageNumber}&_limit=3`
      );
      return res.data;
    } catch (e) {
      console.log(e);
    }
  };

  // To fetch the data from server/api
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["posts", pageNumber], // pageNumber changes, so useState updates.
    queryFn: () => getPostsData(pageNumber), // working like useEffect
    staleTime: Infinity, // stays fresh forever
    cacheTime: Infinity, // keeps it in cache forever
  });


  // mutation function to delete the post
  const deleteMutation = useMutation({
    // deletePost gets from the api.jsx
    // gets the id from below onClick function.
    mutationFn: (id) => deletePost(id),
    onSuccess:(data,id)=>{
      // To delete the data from the localCache
      queryClient.setQueryData(["posts",pageNumber],(currElem)=>{
        return currElem?.filter((post) => post.id !== id)
      })
    }
  });

  // mutation function to update the post
  const updateMutation = useMutation({
    // updatePost gets from the api.jsx
    // gets the id from below onClick function.
    mutationFn: (id) => updatePost(id),
    onSuccess:(apiData,postId)=>{
      // To update the data from the localCache
      queryClient.setQueryData(["posts",pageNumber],(postsData)=>{
        return postsData?.map((curPost)=>{
        return curPost.id === postId ? {...curPost,title:apiData.data.title} : curPost
        })
      })
    }
  });



  if (isPending) return <p>Loading.....</p>;
  if (isError)
    return (
      <p>
        <Error>{error.message}</Error>
      </p>
    );

  return (
    <>
      <ul className="flex flex-col gap-3 mt-5">
        {data?.map((currElem) => {
          const { id, title, body } = currElem;
          return (
            <li key={id} className="bg-slate-300">
              <NavLink to={`/rq/${id}`}>
                <p>{id}</p>
                <p>{title}</p>
                <p>{body}</p>
              </NavLink>

              <button
                onClick={() => deleteMutation.mutate(id)}
                className="bg-cyan-400 p-1 rounded-md cursor-pointer"
                >
                Delete
              </button>

              {/* Tut 117 */}
              <button
                onClick={() => updateMutation.mutate(id)}
                className="bg-cyan-400 p-1 rounded-md cursor-pointer"
              >
                Update
              </button>
            </li>
          );
        })}
      </ul>

      {/* Pagination */}
      <div className="flex gap-3 mt-5">
        <button
          disabled={pageNumber === 0}
          onClick={() => pageNumber > 0 && setPageNumber(pageNumber - 3)}
          className={`bg-black text-white p-1 rounded-md ml-2 transition delay-50 duration-300 ease-in-out
    ${
      pageNumber === 0
        ? "cursor-not-allowed opacity-50"
        : "cursor-pointer hover:scale-105"
    }`}
        >
          Prev
        </button>

        <h2 className="p-1">{pageNumber / 3}</h2>

        <button
          className="bg-black text-white p-1 rounded-md ml-2 hover:scale-110 transition delay-50 duration-300 ease-in-out cursor-pointer"
          onClick={() => setPageNumber((prev) => prev + 3)}
        >
          Next
        </button>
      </div>
    </>
  );
};
