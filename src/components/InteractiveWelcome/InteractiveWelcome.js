"use client"

import { useSearchParams } from "next/navigation";
import React, { useState } from "react";

export default function InteractiveWelcome({children}) {
    const [message, setMessage] = useState('Welcome to InteractiveWelcome component');

    const toggleMessage = () => {
        setMessage(preMess => 
            preMess === "Welcome to InteractiveWelcome component" ? "Welcome to client component" : "Welcome to InteractiveWelcome component"
        )
    }

    const searchParams = useSearchParams();
    console.log(searchParams.get('category'));
    console.log(searchParams.get('sort') || 'A-Z');

    return (
        <div>
            <h2>Interactive Welcome component</h2>
            <p>{message}</p>
            <button onClick={toggleMessage}>Change message</button>
            <div>
                {children}
            </div>
            {/* <ServerComponent/> ko dung cach nay, co the xay ra loi */}
        </div>
    )
}