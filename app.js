require ("dotenv").config();
const express = require ('express');
const app = express();
app.use(express.json());  //Parse JSON bodies

let tasks =[
    {id:1, title:"Education", description:"Complete This weeks assignment", status:"Pending"},
    {id:2, title:"Physical Health", description:"Go To the Gym", status:"Pending"},
    {id:3, title:"Mental Health", description:"Take a break", status:"Pending"}
];

app.get('/', (req, res) =>{
    res.send("Welcome To Task Manager API!");
});

//GET- TO LIST TASKS
app.get('/tasks', (req, res) =>{
    res.status(200).json(tasks);
});

//POST METHOD-TO CREATE A NEW TASK
app.post('/tasks', (req,res) => {
    const newTask = {id:tasks.length + 1,...req.body};
    tasks.push(newTask);
    res.status(201).json(newTask);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => { console.log(`Listening on port ${PORT}`);
});