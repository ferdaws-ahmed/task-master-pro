

const Home = () => {



  const handleAddTask = (e) => {
    e.preventDefault();
    const form = e.target;
    const taskName = form.task.value;
    const description = form.Description.value;
    


    const newTask = {
      title: taskName,
      description: description,
      status: "Pending",
      date: new Date()
    };


    fetch('http://localhost:5000/tasks', {
      method: "POST",
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(newTask)
    }).then(res => res.json())
      .then(data => {
        if (data.insertedId)
        {
          alert('Task added Successfully');
          form.reset()
         }
      })
  };
    
  
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50">
            <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Create New Task</h2>
                <p className="text-gray-500 text-center mb-8">আপনার প্রতিদিনের কাজগুলো গুছিয়ে রাখুন</p>
                
                <form onSubmit={handleAddTask} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1" > Task Title </label>
                        <input type="text" name="task" placeholder="Task Name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"></input>
                    </div>
                    
                    <div>
                       <label className="block text-sm font-medium text-gray-700 mb-1">Task Description</label>
                       <textarea name="Description" placeholder="Write task details" rows="3" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"></textarea>
                    </div>
                    
                    
                    <button 
                        type="submit" 
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Add Task Now
                    </button>
                </form>
            </div>
        </div>
  )
}

export default Home;