import { Navigate, NavLink, useNavigate } from "react-router-dom"
import "../../index.css"

export const Header=()=>{
    return(
        <div className="flex gap-3  font-bold">
        <NavLink to={"/"} className="hover:underline">Home</NavLink>
        <NavLink to={"/trad"} className="hover:underline">FetchOLD</NavLink>
        <NavLink to={"/rq"} className="hover:underline">FetchRQ</NavLink>
        </div>
    )
}