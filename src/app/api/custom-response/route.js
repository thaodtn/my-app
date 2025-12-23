import { NextRequest, NextResponse } from "next/server";

export async function GET(request) {
    const headers = new Headers();
    headers.set("X-message", "From Header Object");
    headers.set("Cache-Control", "no-store");
    headers.set("Content-Type", "application/json");

    return NextResponse.json(
        {message: "The response customed"},
        {
            status: 200,
            // headers: {
            //     "X-message": "hello",
            //     "Cache-Control": "no-store",
            //     "Content-Type": 'application/json'
            // }
            headers: headers
        }
    )
}