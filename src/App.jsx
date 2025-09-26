import { useState } from "react";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import SideBar from "./components/SideBar";
import Project from "./components/Project";



function App() {
  const [projectState , setProjectState] = useState({
    selectedProject : undefined,
    projects : [],
    tasks : []
  })
  function handleStartAddProject(){
    setProjectState((previousState=>{
      return{
        ...previousState,
        selectedProject : null
      }
    }))
  }

  function handleClose(){
    setProjectState((prevState)=>{
      return {
        ...prevState,
        selectedProject : undefined
      }
    })
  }

  function handleAddTask(taskTitle){
    setProjectState((prevState)=>{
      const taskId = Math.random();
      const task={
        title : taskTitle,
        projectId : prevState.selectedProject,
        id : taskId
      }
      return{
        ...prevState,
        tasks : [ task , ...prevState.tasks ]
      }
    })
  }

  function handleDeleteTask(id){
    setProjectState((prevState)=>{
      return{
        ...prevState,
        tasks : prevState.tasks.filter((task)=>task.id !==id)
      }
    })

  }
  
  function handleAddProject(projectData){
    setProjectState((prevState)=>{
      const project = {
        ...projectData ,
        id : Math.random()
      }

      return{
        ...prevState,
        projects : [...prevState.projects , project]
      }
    })
    
  }


  function handleSelectProject(id){
    setProjectState((prevState)=>{
      return {
        ...prevState,
        selectedProject : id
      }
    })
  }

  function handleDeleteProject(id){
    setProjectState((prevState)=>{
      return{
        ...prevState,
        selectedProject : undefined,
        projects : prevState.projects.filter(
          (project)=>project.id!==id
        ),
        tasks : prevState.tasks.filter(
          (task)=>task.projectId !==id
        )
      }
    })
  }
  
  let content;
  if(projectState.selectedProject === null){
    content = <NewProject onAdd={handleAddProject} onClose={handleClose} />
  }else if(projectState.selectedProject === undefined){
    content=<NoProjectSelected onStartAddProject={handleStartAddProject}/>
  }else if(projectState.selectedProject){

    let prj = projectState.projects.filter((project)=>{
      return project.id ===projectState.selectedProject
    })
    
    content=<Project project={prj[0]} tasks={projectState.tasks} onDeleteProject={handleDeleteProject} onAddTask={handleAddTask} onDeleteTask={handleDeleteTask} />
  }


  return (
    <main className="h-screen my-8 flex gap-8">
      <SideBar onStartAddProject={handleStartAddProject} onSelectProject={handleSelectProject} projects={projectState.projects} selectedProject={projectState.selectedProject} />
      {content }
    </main>
  );
}

export default App;
