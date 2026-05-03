import { Link } from "react-router"



const Navbar = () => {



  return (
    <>
     
      <section className="text-center">
        <nav className="w-full bg-amber-200 flex gap-5 justify-center " >
      <Link className= " hover:bg-amber-100 focus:bg-green-200 p-3" to="/" >Home</Link>
      <Link className= " hover:bg-amber-100 focus:bg-green-200 p-3"  to="/all-task">All Task</Link>
    </nav>
      </section>
    
    </>
    
  )
}

export default Navbar;