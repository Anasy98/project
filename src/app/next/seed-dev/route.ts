import { createLocalReq, getPayload } from "payload";
import { seed } from "@/endpoints/seed";
import config from "@payload-config";

// TEMPORARY dev-only seeding endpoint. Runs the seed via the Payload Local API
// (which bypasses access control), so no admin session is required during local
// setup. Returns 404 in production. Safe to delete after seeding.
export const maxDuration = 300;

export async function POST(): Promise<Response> {
  if (process.env.NODE_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }

  const payload = await getPayload({ config });

  try {
    const req = await createLocalReq({}, payload);
    await seed({ payload, req });
    return Response.json({ success: true });
  } catch (e) {
    payload.logger.error({ err: e, message: "Error seeding data (dev)" });
    return new Response(`Error seeding data: ${String(e)}`, { status: 500 });
  }
}
