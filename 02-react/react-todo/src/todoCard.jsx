import { useState } from "react";
export function TodoCard(props) {
    const setData = props.setData;
    const id = props.id;
    const data = props.data;
    const [edit, setEdit] = useState(false);
    const [newTitle, setNewTitle] = useState(props.title);

    function deletedata() {
        setData((data.filter(todo => todo.id != id)))
    }

    function saveData() {
        if (newTitle.trim() === "") {
            return;
        }

        setData((data.map(todo => todo.id === id ? { ...todo, title: newTitle } : todo)))
        setEdit(false);
    }
    return (
        <>
            {edit ? (<div className='todo-box'>
                <div className='todo-title'>
                    <input className="new-input" type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
                </div>
                <div className='edit-buttons'>
                    <button onClick={saveData} className='save-button'>Save</button>
                    <button onClick={() => setEdit(false)} className='cancel-button'>Cancel</button>
                </div>
            </div>) : (<div className='todo-box'>
                <div className='todo-title'>
                    {props.title}
                </div>
                <div className='edit-buttons'>
                    <button onClick={deletedata} className='delete-button'>Delete</button>
                    <button onClick={() => setEdit(true)} className='edit-button'>Edit</button>
                </div>
            </div>)}
        </>
    )
}