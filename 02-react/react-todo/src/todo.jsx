export function Todo(props) {
    const setData = props.setData;
    const id = props.id;
    const data = props.data;
    function deleteData() {
        setData((data.filter(x => x.id != id)))
    }
    return (
        <div className='todo-box'>
            <div className='todo-title'>
                {props.title}
            </div>
            <div className='edit-buttons'>
                <button onClick={deleteData} className='delete-button'>Delete</button>
                <button className='edit-button'>Edit</button>
            </div>
        </div>
    )
}