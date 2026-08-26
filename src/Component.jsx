import React, {useState} from "react"

function Component(){
    const [tasks,setTasks] = useState([]);
    const [newTasks,setNewTasks] = useState("");

    function addTask(){
       if (newTasks.trim() !== ""){
            setTasks(t => [...t,newTasks]);
            setNewTasks("");
       }


    }
    function removeTask(index){
        const updatedTasks = tasks.filter((_,i) => i!== index);
        setTasks(updatedTasks);

    }
    function handleTaskChange(event){
        setNewTasks(event.target.value);

    }
    function moveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index],updatedTasks[index-1]] = [updatedTasks[index-1],updatedTasks[index]];
            setTasks(updatedTasks);
        }


    }
    function moveTaskDown(index){
         if(index < tasks.length-1){
            const updatedTasks = [...tasks];
            [updatedTasks[index],updatedTasks[index+1]] = [updatedTasks[index+1],updatedTasks[index]];
            setTasks(updatedTasks);
        }

    }

    return(<><div className="to-do-list">
                <h2>To Do List</h2>
                <input type="text" value={newTasks} placeholder="Enter a Task...." onChange={handleTaskChange}></input>
                <button className="add-button" onClick={addTask}>Add</button>

          </div>
           <ol>
            {tasks.map((task,index) => <li key={index}  >
                                            <span className="text">{task}</span>
                                            <button className="delete-button" onClick={() => removeTask(index)}>Delete</button>
                                            <button className="move-button" onClick={() => moveTaskUp(index)} >👆</button>
                                            <button className="move-button" onClick={() => moveTaskDown(index)}>👇</button>
                                        </li>)}

          </ol>
          </>);
}

export default Component