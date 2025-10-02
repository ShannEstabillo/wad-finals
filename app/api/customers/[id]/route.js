import dbConnect from "@/lib/db";
import Customer from "@/models/Customer";

export async function GET(_, { params }) {
  await dbConnect();
  try {
    const customer = await Customer.findById(params.id);
    if (!customer) {
      return new Response(JSON.stringify({ error: "Customer not found" }), { status: 404 });
    }
    return new Response(JSON.stringify(customer), { status: 200 });
  } catch {
    return new Response(JSON.stringify({ error: "Invalid ID" }), { status: 400 });
  }
}

export async function PUT(req, { params }) {
  await dbConnect();
  try {
    const body = await req.json();
    const updated = await Customer.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      return new Response(JSON.stringify({ error: "Customer not found" }), { status: 404 });
    }
    return new Response(JSON.stringify(updated), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 400 });
  }
}

export async function DELETE(_, { params }) {
  await dbConnect();
  try {
    const deleted = await Customer.findByIdAndDelete(params.id);
    if (!deleted) {
      return new Response(JSON.stringify({ error: "Customer not found" }), { status: 404 });
    }
    return new Response(null, { status: 204 });
  } catch {
    return new Response(JSON.stringify({ error: "Invalid ID" }), { status: 400 });
  }
}
