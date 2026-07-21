function TaskItem({task, onToggle}) {
    console.log("TaskItem 렌더링");

    return (
        <div>
            <button onClick={() => onToggle(task.id)}>
                {task.title}
            </button>
        </div>
    );
}

export default memo(TaskItem);