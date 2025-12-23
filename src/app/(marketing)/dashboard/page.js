import Link from "next/link"
import styles from "./dashboard.module.css"
export default function DashBoardPage() {
    // throw new Error('Mo phong loi');
    return (
        <div className={styles.container}>
            <h1>Dash Board</h1>
            <p>This is the Dash Board page</p>
            <Link href='/dashboard/settings'>Go to settings</Link>
        </div>
    )
}