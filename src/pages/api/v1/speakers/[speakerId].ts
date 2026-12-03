import type { NextApiRequest, NextApiResponse } from "next";
import { deleteSpeaker } from "back-features/speakers";
import { requireAdmin } from "utils/admin-auth";

export default function handler(
  request: NextApiRequest,
  response: NextApiResponse
) {
  if (request.method === "DELETE") {
    authorizeAndDelete(request, response);
  } else {
    response.setHeader("Allow", "DELETE");
    response.status(405).json({ error: "Method not allowed" });
  }
}

async function authorizeAndDelete(
  request: NextApiRequest,
  response: NextApiResponse
) {
  let admin;
  try {
    admin = await requireAdmin(request.headers.authorization);
  } catch (error) {
    response.status(401).json({ error: "Invalid or expired admin token" });
    return;
  }

  if (!admin) {
    response.status(403).json({ error: "Admin authorization required" });
    return;
  }

  const { speakerId } = request.query;
  if (typeof speakerId !== "string" || !speakerId.trim()) {
    response.status(400).json({ error: "Invalid speaker ID" });
    return;
  }

  try {
    await deleteSpeaker(speakerId);
    response.status(204).end();
  } catch (error) {
    response.status(500).json({ error: "Failed to delete speaker" });
  }
}
