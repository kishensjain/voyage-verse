import { prisma } from "../../../lib/prisma";
import { createTripSchema } from "../../../validations/trip";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const validation = createTripSchema.safeParse(body);

    if (!validation.success) {
      return Response.json(
        {
          success: false,
          message: "Validation failed",
          errors: validation.error.issues.map((issue) => ({
            field: issue.path.join(".") || "body",
            message: issue.message,
          })),
        },
        { status: 400 },
      );
    }

    const { title, budget, startDate, endDate, userId } = validation.data;

    const trip = await prisma.trip.create({
      data: {
        title,
        budget,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        userId,
      },
    });

    return Response.json(
      {
        success: true,
        message: "Trip created successfully",
        data: trip,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return Response.json(
        {
          success: false,
          message: "Invalid JSON request body",
        },
        { status: 400 },
      );
    }

    console.error("Error creating trip:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to create trip",
      },
      { status: 500 },
    );
  }
}
