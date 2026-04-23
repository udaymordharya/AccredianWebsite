import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email } = body;

        if (!name || !email) {
            return NextResponse.json(
                { message: "Name and email are required" },
                { status: 400 }
            );
        }

        // Mock saving data
        console.log("Lead captured:", { name, email });

        return NextResponse.json(
            { message: "Lead captured successfully!" },
            { status: 201 }
        );
    } catch (error) {
        return NextResponse.json(
            { message: "An error occurred" },
            { status: 500 }
        );
    }
}
