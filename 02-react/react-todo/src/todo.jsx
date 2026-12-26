export function Todo(props) {
    const setData = props.setData;
    const id = props.id;
    const data = props.data;
    function deleteData() {
        setData((data.filter(x => x.id != id)))
    }
    function editData() {
        const newTitle = prompt("Enter new title:", props.title);

        if (newTitle === null || newTitle.trim() === "") {
            return;
        }

        setData((data.map(todo => todo.id === id ? { ...todo, title: newTitle } : todo)));
    }
    return (
        <div className='todo-box'>
            <div className='todo-title'>
                {props.title}
            </div>
            <div className='edit-buttons'>
                <button onClick={deleteData} className='delete-button'>Delete</button>
                <button onClick={editData} className='edit-button'>Edit</button>
            </div>
        </div>
    )
}