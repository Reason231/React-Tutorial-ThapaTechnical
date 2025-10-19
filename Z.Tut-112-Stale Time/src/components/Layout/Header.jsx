import { Navigate, NavLink, useNavigate } from "react-router-dom"
import "../../index.css"

export const Header=()=>{
    return(
        <div className=".navstyle">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/trad"}>FetchOLD</NavLink>
        <NavLink to={"/rq"}>FetchRQ</NavLink>
        </div>
    )
}