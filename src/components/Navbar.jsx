import {Link} from 'react-router-dom';


const Navbar = () =>{
    return(
        <div className="navbar bg-accent bg-opacity-20 text-dark p-4 flex space-x-6 justify-center">
    
            <li><Link className='nav-link px-2 py-1 rounded hover:bg-accent hover:text-light transition' to ="/usestate" >UseState</Link></li>
            <li><Link className='nav-link px-2 py-1 rounded hover:bg-accent hover:text-light transition' to ="/useref" >UseRef</Link></li>
            <li><Link className='nav-link px-2 py-1 rounded hover:bg-accent hover:text-light transition' to ="/usereducer" >UseReducer</Link></li>
            <li><Link className='nav-link px-2 py-1 rounded hover:bg-accent hover:text-light transition' to ="/usememo" >UseMemo</Link></li>
            <li><Link className='nav-link px-2 py-1 rounded hover:bg-accent hover:text-light transition' to ="/useeffect" >UseEffect</Link></li>
            <li><Link className='nav-link px-2 py-1 rounded hover:bg-accent hover:text-light transition' to ="/usecontext" >UseContext</Link></li>
            <li><Link className='nav-link px-2 py-1 rounded hover:bg-accent hover:text-light transition' to ="/usecallback" >UseCallback</Link></li>
            <li><Link className='nav-link px-2 py-1 rounded hover:bg-accent hover:text-light transition' to ="/home" >Home</Link></li>
        </div>
    )
}

export default Navbar;
