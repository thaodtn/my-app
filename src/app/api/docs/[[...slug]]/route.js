import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    const { slug } = await params;

    if (slug) {
        return NextResponse.json({
            message: `ban dang xem document tai duong dan ${slug.join('/')}`,
            pathSegments: slug
        })
    }

    return NextResponse.json({
        message: "ban dang xem trang chinh cua document",
        pathSegments: []
    })
}