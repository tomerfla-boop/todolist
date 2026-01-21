import { useState, useRef, useEffect } from 'react';

export function TaskItem({ task, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isEditing]);

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(task.id, editText.trim());
            setIsEditing(false);
        } else {
            setEditText(task.text); // Revert if empty
            setIsEditing(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            setEditText(task.text);
            setIsEditing(false);
        }
    };

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div
                className="checkbox-custom"
                onClick={() => onToggle(task.id)}
                role="button"
                tabIndex="0"
            >
                {task.completed && <span>✓</span>}
            </div>

            {isEditing ? (
                <input
                    ref={inputRef}
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={handleKeyDown}
                    className="edit-input"
                />
            ) : (
                <span
                    className="task-text"
                    onDoubleClick={() => setIsEditing(true)}
                >
                    {task.text}
                </span>
            )}

            <div className="task-actions">
                <button
                    className="icon-btn edit"
                    onClick={() => setIsEditing(true)}
                    title="Edit"
                >
                    ✎
                </button>
                <button
                    className="icon-btn delete"
                    onClick={() => onDelete(task.id)}
                    title="Delete"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
