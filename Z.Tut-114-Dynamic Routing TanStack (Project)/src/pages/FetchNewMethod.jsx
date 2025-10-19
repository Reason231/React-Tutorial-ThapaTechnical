import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { NavLink } from "react-router-dom";

export const FetchNewMethod = () => {
  const getPostsData = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
      return res.data;
    } catch (e) {
      console.log(e);
    }
  };

  // To fetch the data from server/api
  const { data } = useQuery({
    queryKey: ["posts"], // working like useState
    queryFn: getPostsData, // working like useEffect
    staleTime:5000,     // 5sec
  });

  return (
    <>
      <ul className="flex flex-col gap-3">
        {data?.map((currElem) => {
          const { id, title, body } = currElem;
          return (
            <li key={id} className="bg-slate-300">
              <NavLink to={`/rq/${id}`}>
                <p>{id}</p>
                <p>{title}</p>
                <p>{body}</p>
              </NavLink>
            </li>
          );
        })}
      </ul>
    </>
  );
};
