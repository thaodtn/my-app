"use client";
import { useState } from "react";
import { logClientMessage } from "./actions";
import styles from "./log-message.module.css";

export default function LogMessagePage() {
    const [ isLoading, setIsLoading ] = useState(false);
    const [ response, setResponse ] = useState(null);

    const handleSendMessage = async (messageContent) => {
        setIsLoading(true);
        try {
            const result = await logClientMessage(messageContent);
            if (result.success === true) {
                setResponse({type: "success", message: result.message});
            } else {
                setResponse({type: "error", message: `Loi: ${result.message}`});
            }
        } catch (error) {
            setResponse({type: "error", message: `Loi khi goi Server Action: ${error.message}`})
        }
        setIsLoading(false);
    }

    return (
        <div>
            <h1>Server Action from onClick</h1>
            <button
                onClick={() => handleSendMessage("Tin nhan tu button 1")}>
                Send Message 1
            </button>
            {response && (
                <div className={`${styles.container} ${response.type === 'success'? styles.responseSuccess : styles.responseError}`}>                    
                    <p>{response.message}</p>
                </div>
            )
            }
        </div>
    )
}