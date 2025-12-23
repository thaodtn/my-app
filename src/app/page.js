import Image from "next/image";
import styles from "./page.module.css";
import InteractiveWelcome from "@/components/InteractiveWelcome/InteractiveWelcome";
import ServerComponent from "@/components/ServerComponent/ServerComponent";
import ClientComponent from "@/components/ClientComponent/ClientComponent";

export const metadata = {
  title: "Trang chu",
  description: "Blog trang chu",
};

export default async function Home({ searchParams }) {
    //http://localhost:3000/?category=electronic&sort=price
    const { category, sort = "A-Z"} = await searchParams;
    console.log(category, sort);

    const nonSerializableFunc = () => {
        console.log('This is a nonSerializableFunc');
        return "Hello from nonSerializableFunc";
    }
  return (
    <div>
        Hello
        <InteractiveWelcome>
            <ServerComponent/>
        </InteractiveWelcome>

        {/* <ClientComponent serializableProp={nonSerializableFunc} /> */}
    </div>
  );
}
