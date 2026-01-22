import { NavLink } from "react-router-dom";

export default function Menu(){
    return(
    <div className="w-full p-5 text-white">
        {/* partie navigation */}
        <ul className="flex items-center justify-between p-2">
          <ol><NavLink to="/" className={({isActive})=>(isActive) ? "activeLink": undefined }>Home</NavLink></ol>
          <ol><NavLink to="/add" className={({isActive})=>(isActive) ? "activeLink": undefined }>Add Techno</NavLink></ol>
          <ol><NavLink to="/list" className={({isActive})=>(isActive) ? "activeLink": undefined }>All Techno</NavLink></ol>
        </ul>
    </div>
    );
}