"use server";

export async function logClientMessage(message) {
    console.log("Server Action:", message);
    return { message: `Server Action da nhan message ${message}`,
            success: true
        }
}