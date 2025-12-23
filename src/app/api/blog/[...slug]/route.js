import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    const { slug } = await params;

    return NextResponse.json({
        message: `ban dang xem blog tai duong dan ${slug.join('/')}`,
        pathSegments: slug
    })
    
}