import { NextResponse } from "next/server";

export async function GET(request) {
    try {
        throw new Error("Day la mot loi co chu dich");
        return NextResponse.json({message: "Thanh cong"});
    } catch(error) {
        console.log("Loi trong API don gian", error.message);
        return NextResponse.json({
            message: "da xay ra loi",
            error: error.message,
            code: "API_ERROR_01"
        }, {
            status: 500
        })
    }
}