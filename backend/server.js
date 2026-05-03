const express = require('express');
const app = express()
const port = 5000

const cors = require('cors');
app.use(cors());
app.use(express.json());



const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');



const uri = "mongodb+srv://task_master:Z65E0vblvtNfwPVZ@cluster0.ftvgrmt.mongodb.net/?appName=Cluster0";





// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    await client.connect();
    console.log("MongoDB connect successful by native driver");



      //create database and collection
    const database = client.db("task_master");
    const taskCollection = database.collection("tasks");


    // add task
    app.post('/tasks', async (req, res) => {
      const newTask = req.body;
      console.log('New task Received: ', newTask);
      const result = await taskCollection.insertOne(newTask);
      res.send(result)
    })


    // load task
    app.get('/tasks', async (req, res) => {
      const cursor = taskCollection.find();
      const result = await cursor.toArray()
      res.send(result)
    })


    //update task---- status: completed
    app.patch('/tasks/:id', async (req, res) => {
      const id = req.params.id;
      const find = { _id: new ObjectId(id) };
      const updateDoc = {
        $set: {
          status: "Completed"
        }
      };
      const result = await taskCollection.updateOne(find, updateDoc);
      res.send(result)
    })

    
      //Delete Task
    app.delete('/tasks/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await taskCollection.deleteOne(query);
      res.send(result);
    }) 
    
    // task update
    app.patch('/tasks/edit/:id', async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const updatedTask = req.body;
      const updateDoc = {
        $set: {
          title: updatedTask.title,
          description: updatedTask.description
        }
      }

      const result = await taskCollection.updateOne(filter, updateDoc);
      res.send(result);
    })
  


    app.get('/', (req, res) => {
      res.send('task master server is running and DB connected.');
    })


  } catch (error) {
    console.error('DB connection error', error)
  }
}
run().catch(console.dir);




app.listen(port, () => {
  console.log(`Server is running in : http://localhost:${port}`);
})

