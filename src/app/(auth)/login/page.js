"use client"
import { useState } from "react"
import styles from "./login.module.css"
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = (e) => {
        e.preventDefault();
        //gia lap logic login
        if ((username === 'admin') && (password === '123456')) {
            alert('Login successfull');
            router.push('/dashboard');
        }
        else {
            alert('Invalid');
        }
    }

    return (
        <div className={styles.container}>
            <h1>Login</h1>
            <form className={styles.form} onSubmit={handleLogin}>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required>
                    </input>
                </div>
                <div>
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required>
                    </input>
                </div>
                <button type="submit" className={styles.button}>Login</button>
            </form>
            <button className={styles['back-button']} onClick={(e) => router.back()}>
                Go Back
            </button>
        </div>
    )
}