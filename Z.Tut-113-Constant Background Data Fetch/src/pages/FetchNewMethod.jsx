import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const FetchNewMethod = () => {


  const getPostsData = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/posts")
       return res.data
    } catch (e) {
      console.log(e);
    }
  };

  // To fetch the data from server/api
  const { data } = useQuery({
    queryKey: ["posts"], // working like useState
    queryFn: getPostsData, // working like useEffect
    // gcTime:1000,
    // staleTime:5000,     // 5sec
    refetchInterval:1000,   // It re-fetch the data only while the website tab is open
    refetchIntervalInBackground:true   // fetch while the website page tab is not open
  });

  return (
    <>
      <ul>
        {data?.map((currElem) => {
          const { id, title, body } = currElem;
          return(
            <li key={id}>
                <p>{id}</p>
                <p>{title}</p>
                <p>{body}</p>
            </li>
          )
        })}
      </ul>
    </>
  );
};
