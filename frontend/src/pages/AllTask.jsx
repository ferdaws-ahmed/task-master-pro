import { useState } from "react";
import { useEffect } from "react";




const AllTask = () => {
  
  const [tasks, setTask] = useState([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);


  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then(res => res.json())
      .then(data => {
        setTask(data);
      })
    

  }, []);

// Task Complete button
  const handleComplete = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PATCH"
    })
      .then(res => res.json())
      .then(data => {
        if (data.modifiedCount > 0) {
          const remaining = tasks.map(task => task._id === id ? { ...task, status: "Completed" } : task);
          setTask(remaining);
          alert("task Complete successfully");
         }
       })
  }


  //Delete Button
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method:"DELETE"
    })
      .then(res => res.json())
      .then(data => {
        if (data.deletedCount > 0) {
          const remaining = tasks.filter(task =>  task._id !== id );
          setTask(remaining)
          alert('Task Delete Successfully.')
        }
      })
  }



  


  //Modal Open-close
  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
   }
  
  
  //edit task
  const handleUpdate = (e) => {
    e.preventDefault()
    const form = e.target;
    const title = form.title.value;
    const description = form.description.value;
    const updatedTask = { title, description };


    fetch(`http://localhost:5000/tasks/edit/${editingTask._id}`, {
      method: "PATCH",
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(updatedTask)
    })
      .then(res => res.json())
      .then(data => {
        if (data.modifiedCount > 0) {
          const updateList = tasks.map(task => task._id === editingTask._id ? { ...task, title, description } : task);
          setTask(updateList)
          setModalOpen(false)
          alert('Task Update successfully');
        }
      })

  }



  return (
    
    <>
         <section className="text-center">
        <h1 className="text-5xl bold underline mt-10">Total ({tasks.length}) tasks is Stored</h1>
         
        <div  className="flex  gap-5 justify-center mt-20 ">
          {
            tasks.map(task => (
              <div key={task._id} className="flex-gr w-[300px] h-[200px] bg-amber-100 p-5">
                <h1 className="text-2xl  underline">{task.title}</h1>
                <p>{task.description}</p>
               <p>
                    Create Date :{" "}
                    {new Date(task.date).toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                <div className="flex gap-5 mt-5  ">
                  <button onClick={() => {handleComplete(task._id)}} className={` ${task.status === "Completed" ? 'bg-gray-400 px-2 rounded-2xl' : 'bg-green-400 px-2 rounded-2xl '}`}>{ task.status === "Completed" ? "Completed" : "Mark Complete" }</button>
                  <button onClick={() => {openEditModal(task)}} className="bg-purple-400 px-2 rounded-2xl">Edit</button>
                  <button onClick={() => {handleDelete(task._id)}} className="bg-red-400 px-2 rounded-2xl">Delete </button>
                </div>
              </div>
            )
              
            )
          }
        </div>
        {/* Modal UI */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-transparent  flex justify-center items-center z-50 p-4">
            <div className="bg-white  p-8 rounded-xl w-full max-w-md shadow-2xl text-left">
              <h2 className="text-2xl font-bold mb-4">Edit Task</h2>
             <form onSubmit={handleUpdate}>
                <div className="mb-4">
                  <label className="block mb-1 font-semibold">Title</label>
                  <input name="title" defaultValue={editingTask?.title} className="w-full border p-2 rounded" required />
                </div>
                <div className="mb-4">
                  <label className="block mb-1 font-semibold">Description</label>
                  <textarea name="description" defaultValue={editingTask?.description} className="w-full border p-2 rounded h-24" required />
                </div>
                <div className="flex justify-end gap-3">
                  <button type="button" onClick={() => setModalOpen(false)} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
                  <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Update</button>
                </div>
              </form>
            </div>
          </div>
        )}
         </section>
    </>
  )
}

export default AllTask;