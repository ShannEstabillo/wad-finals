import dbConnect from "@/lib/db";
import Customer from "@/models/Customer";

export async function GET() {
  await dbConnect();
  try {
    const customers = await Customer.find({});
    return new Response(JSON.stringify(customers), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Failed to fetch customers" }), { status: 500 });
  }
}

export async function POST(req) {
  await dbConnect();
  try {
    const body = await req.json();
    const customer = await Customer.create(body);
    return new Response(JSON.stringify(customer), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 400 });
  }
}
