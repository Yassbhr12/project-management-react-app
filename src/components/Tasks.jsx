import NewTask from "./NewTask";

export default function Tasks({onAdd , onDelete , tasks , selectedProjectId}){
    console.log(tasks)
    return (
        <section>
            <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
            <NewTask onAdd={onAdd}/>
            {tasks.filter((task)=>task.projectId===selectedProjectId).length ===0 && <p className="text-stone-800 my-4 ">This project does not have any tasks yet.</p>}
            {tasks.filter((task)=>task.projectId===selectedProjectId).length >0 && (<ul className="p-4 mt-8 rounded-md bg-stone-100">
                    {tasks
                        .filter((task)=>task.projectId === selectedProjectId)
                        .map((task)=>(
                        <li key={task.id} className="flex justify-between my-4" >
                            <span>{task.title}</span>
                            <button className="text-stone-700 hover:text-red-500" onClick={()=>onDelete(task.id)}>Clear</button>
                        </li>
                    ))
                    }
                </ul>)
            }
            
        </section>
    )
}