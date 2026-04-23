import { connectDB } from "../utils/db";
import Lead from "../models/Lead";

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    if (!body.name || !body.email) {
      return Response.json(
        { error: "Missing fields" },
        { status: 400 }
      );
    }

    const newLead = await Lead.create(body);

    return Response.json({
      message: "Lead saved to DB",
      data: newLead,
    });
  } catch (error) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}