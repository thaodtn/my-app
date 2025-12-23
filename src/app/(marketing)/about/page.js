import styles from "./about.module.css"

export const metadata = {
  title: "Trang about",
  description: "Blog about",
};

export default function AboutPage() {
    return (
        <div className={styles.container}>
            <h1>About Us</h1>
            <p>This is the about page</p>
        </div>
    )
}