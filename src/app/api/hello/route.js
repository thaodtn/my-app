import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request) {
    const { searchParams } = request.nextUrl;
    const name = searchParams.get('name') || 'Guest';
    const age = searchParams.get('age') || 'Unknown';

    const headersList = await headers();
    const userAgent = headersList.get('user-agent');

    
    return NextResponse.json({
        message: `Hello, ${name}`,
        age: age,
        userAgent: userAgent
    });
}

export async function POST(request) {
    const body = await request.json();
    return NextResponse.json({
        body
    }, {
        status: 300
    });
}