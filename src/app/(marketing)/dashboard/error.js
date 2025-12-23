"use client";
import styles from "./error.module.css"

export default function DashboardError({ error, reset}) {
    return (
        <div className={styles['error-container']}>
            <h2>Something error</h2>
            <p>{error.message}</p>
            <button className={styles['retry-button']} onClick={() => reset()}>
                Try again
            </button>
        </div>
    )
}