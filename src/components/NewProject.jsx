
import { useRef, useState } from "react";
import Input from "./Input";
import Modal from "./Modal";

export default function NewProject({onAdd ,onClose}){
    const titleRef = useRef(null)
    const descriptionRef = useRef(null)
    const dueDateRef = useRef(null)
    const modal = useRef()

    

    function handleSave(){
        const enteredTitle = titleRef.current.value;
        const enteredDescription = descriptionRef.current.value;
        const enteredDueDate = dueDateRef.current.value;
        if(enteredTitle.trim() ==="" || enteredDescription.trim() ==="" || enteredDueDate.trim() ===""){
            modal.current.open();
            return;
        }
        onAdd({title : enteredTitle , description : enteredDescription , dueDate : enteredDueDate})
        titleRef.current.value ="";
        descriptionRef.current.value ="";
        dueDateRef.current.value ="";


        
    }

    return (
        <>
        <Modal ref={modal} buttonCaption="Okey" >
            <h2 className='text-xl font-bold text-stone-700 my-4 '>Invalid Input</h2>
            <p className='text-stone-600 mb-4'>Oops ... looks like you forget to enter a value.</p>
            <p className='text-stone-600 mb-4'>Please make sure you provide a valid value for every input field.</p>
        </Modal>
        <div className="w-[35rem] mt-16">
            <menu className="flex items-center justify-end gap-4 my-4">
                <li>
                    <button className="text-stone-800 hover:text-stone-950" onClick={onClose}>Cancel</button>
                </li>
                <li>
                    <button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" onClick={handleSave}>Save</button>
                </li>
            </menu>
            <div>
                <Input ref={titleRef}  label="Title"/>
                <Input ref={descriptionRef}  textarea label="Description"/>
                <Input ref={dueDateRef}  label="Due Date" type="date" />
            </div>

        </div>
    </>
    )
}