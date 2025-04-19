import React, { PureComponent } from 'react';

class TodoItem extends PureComponent {
    handleDelete = () => {
        this.props.onDelete(this.props.todo.id);
    };

    handleEdit = () => {
        const newTask = prompt("Edit your task:", this.props.todo.task);
        if (newTask) {
            this.props.onEdit(this.props.todo.id, newTask);
        }
    };

    render() {
        const { task } = this.props.todo;

        return (
            <div className="todo-item">
                <span>{task}</span>
                <button onClick={this.handleEdit}>Edit</button>
                <button onClick={this.handleDelete}>Delete</button>
            </div>
        );
    }
}

export default TodoItem;
