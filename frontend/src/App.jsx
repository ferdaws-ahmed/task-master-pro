import { Outlet } from "react-router"
import Navbar from "./components/Navbar/Navbar"




function App() {


  return (
    <>
      <section className="">
        <Navbar></Navbar>
        <div>
          <Outlet>

          </Outlet>
        </div>
        
      </section>
    </>
  )
}

export default App
