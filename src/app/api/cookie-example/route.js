import { NextResponse } from "next/server";

export async function GET(request) {
    const response = NextResponse.json({
        message: "Cookie da duoc thiet lap"
    });

    response.cookies.set("myCookie", "Hello from cookie", {path: "/", maxAge: 60*1});
    response.cookies.set("myToken", "Token from cookie", {path: "/", maxAge: 60*1});
    return response;
}

export async function DELETE(request) {
    const response = NextResponse.json({
        message: "Cookie da duoc thiet lap"
    });

    response.cookies.delete("myCookie"); //xoa cookies
    return response;
}