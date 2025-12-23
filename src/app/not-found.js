import Link from "next/link";
import styles from "./not-found.module.css"

export default function NotFound() {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>404 - Page not found</h1>
            <p className={styles.message}>Sorry, the page you are looking for does not exist</p>
            <Link href='/' className={styles['home-link']}>Go to Home</Link>
        </div>
    )
}