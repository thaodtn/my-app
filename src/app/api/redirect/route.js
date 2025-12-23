import { NextResponse } from "next/server";

export async function GET(request) {
    const redirectUrl = "https://nextjs.org/docs";
    return NextResponse.redirect(redirectUrl);
    
}