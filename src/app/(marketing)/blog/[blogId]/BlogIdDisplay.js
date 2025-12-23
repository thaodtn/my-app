"use client"
import React from "react"
import { useParams } from "next/navigation"

export default function BlogIdDisplay() {
    const params = useParams(); //"use client" thì dùng cách này
    const { blogId } = params;

    return <p>ID (from useParams) {blogId}</p>
}