import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { name, email, password, role, organizationName } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required fields." },
        { status: 400 }
      );
    }

    // Check if user already exists in MongoDB
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email address already exists." },
        { status: 409 }
      );
    }

    // Hash user password
    const hashedPassword = await bcrypt.hash(password, 10);
    const userRole = role === "ORGANIZER" ? "ORGANIZER" : "ATTENDEE";

    let organizationId: string | undefined = undefined;

    // If registering as Organizer, create enterprise Organization record
    if (userRole === "ORGANIZER") {
      const orgSlug = (organizationName || name || "my-org")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "") + "-" + Math.floor(1000 + Math.random() * 9000);

      const organization = await prisma.organization.create({
        data: {
          name: organizationName || `${name}'s Organization`,
          slug: orgSlug,
        },
      });

      organizationId = organization.id;
    }

    // Create User record in MongoDB Atlas
    const newUser = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        passwordHash: hashedPassword,
        role: userRole,
        organizationId: organizationId || null,
      },
    });

    return NextResponse.json({
      success: true,
      message: "User account created successfully!",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        organizationId: newUser.organizationId,
      },
    });
  } catch (error: any) {
    console.error("Signup Registration Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to register user account." },
      { status: 500 }
    );
  }
}
