"use client"

import React from "react";

export default function ClientComponent({ serializableProp }) {
    console.log('ClientComponent:', serializableProp);

    return (
        <div>
            <h2>Client Component</h2>
            <p>{serializableProp ? serializableProp.toString() : 'Prop is null or undefined'}</p>
        </div>
    )
}