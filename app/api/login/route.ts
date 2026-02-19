import { NextRequest, NextResponse } from "next/server";

// Dummy users database
const DUMMY_USERS = [
    { email: "admin@example.com", password: "admin123", name: "Admin User" },
    { email: "user@example.com", password: "user123", name: "John Doe" },
    { email: "test@test.com", password: "test123", name: "Test User" },
];

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json();

        // Validate input
        if (!email || !password) {
            return NextResponse.json(
                { success: false, message: "Email and password are required" },
                { status: 400 }
            );
        }

        // Simulate network delay (500ms - 1.5s)
        await new Promise((resolve) =>
            setTimeout(resolve, 500 + Math.random() * 1000)
        );

        // Find user
        const user = DUMMY_USERS.find(
            (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (user) {
            return NextResponse.json({
                success: true,
                message: "Login successful!",
                user: {
                    email: user.email,
                    name: user.name,
                    token: "dummy-jwt-token-" + Date.now(),
                },
            });
        } else {
            return NextResponse.json(
                { success: false, message: "Invalid email or password" },
                { status: 401 }
            );
        }
    } catch {
        return NextResponse.json(
            { success: false, message: "Something went wrong" },
            { status: 500 }
        );
    }
}
