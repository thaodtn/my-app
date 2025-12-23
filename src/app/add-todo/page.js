"use client";

import styles from "./ad-todo.module.css";
import { addTodo } from "./actions";
import { useActionState, useEffect } from "react";

export default function AddTodoPage() {
    const [ formState, formAction ] = useActionState(addTodo, 
        {message: null, success: null, counter: 0}
    );

    useEffect(() => {
        if (formState.success) {
            alert(formState.message);
            
        } else if (formState.success === false && formState.message) {
            alert(formState.message);
        }
    }, [formState])

    return (
        <div className={styles.container}>
            <h1>Add Todo {formState.counter}</h1>
            {/* <form action={addTodo} className={styles.formContainer}> */}
            <form action={formAction} className={styles.formContainer}>
                <label htmlFor="todo">Task name:</label>
                <input
                    type="text"
                    id="todo"
                    name="todo"
                    required
                />
                <button type="submit">Add</button>
            </form>
        </div>
    )
}