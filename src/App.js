import React, { Component } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

class App extends Component {
  state = {
    todos: []
  };

  addTodo = (task) => {
    const newTodo = {
      id: Date.now(),
      task
    };
    this.setState((prevState) => ({
      todos: [...prevState.todos, newTodo]
    }));
  };

  deleteTodo = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.filter(todo => todo.id !== id)
    }));
  };

  editTodo = (id, newTask) => {
    this.setState((prevState) => ({
      todos: prevState.todos.map(todo =>
        todo.id === id ? { ...todo, task: newTask } : todo
      )
    }));
  };

  render() {
    return (
      <div className="app">
        <h1>To-Do List</h1>
        <TodoForm onAdd={this.addTodo} />
        <TodoList
          todos={this.state.todos}
          onEdit={this.editTodo}
          onDelete={this.deleteTodo}
        />
      </div>
    );
  }
}

export default App;
