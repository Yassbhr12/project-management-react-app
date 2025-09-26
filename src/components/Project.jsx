
import Tasks from "./Tasks"

export default function Project({project , onDeleteProject , onAddTask , onDeleteTask , tasks}){

    const formattedDate = new Date(project.dueDate).toLocaleDateString("en-US" , {
        year : "numeric",
        month : "short",
        day : "numeric"
    })
    return(
        <div className="w-[35rem] mt-16">
            <header className="pb-4 mb-4 border-b-2 border-stone-300">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-stone-600 mb-2" >{project.title}</h1>
                    <button className="text-stone-600 hover:text-stone-950"  onClick={()=>onDeleteProject(project.id)}>Delete</button>
                </div>
                <p className="mb-4 text-stone-400">{formattedDate}</p>
                <p className="text-stone-600 whitespace-pre-wrap">{project.description}</p>
            </header>


        <Tasks tasks={tasks} selectedProjectId={project.id} onAdd={onAddTask} onDelete={onDeleteTask}/>

            {/* <h2>Tasks</h2>
            <input type="text" ref={inputTask}/>
            <button className="text-stone-800 hover:text-stone-950" onClick={handleAddTask}>Add Task</button>
            {tasks.map((task)=><div key={task}>
                <p>{task}</p>
                <button onClick={()=>handleClear(task)}>Clear</button>
            </div>
            
            )} */}
        </div>
    )
}