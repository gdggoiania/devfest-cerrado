import type { NextApiRequest, NextApiResponse } from "next";
import { createSpeaker, getSpeaker } from "back-features/speakers";
import { requireAdmin } from "utils/admin-auth";

const isOptionalString = (value: unknown) =>
  value === undefined || typeof value === "string";

export default function handler(
  request: NextApiRequest,
  response: NextApiResponse
) {
  if (request.method === "GET") {
    getSpeaker()
      .then((speaker) => {
        response.json(speaker);
      })
      .catch((error) => {
        response.status(500).send(error);
      });
  } else if (request.method === "POST") {
    authorizeAndCreate(request, response);
  } else {
    response.setHeader("Allow", "GET, POST");
    response.status(405).json({ error: "Method not allowed" });
  }
}

async function authorizeAndCreate(
  request: NextApiRequest,
  response: NextApiResponse
) {
  try {
    const admin = await requireAdmin(request.headers.authorization);
    if (!admin) {
      response.status(403).json({ error: "Admin authorization required" });
      return;
    }

    const {
      key,
      id,
      companyTitle,
      mini_bio,
      name,
      photo,
      tech,
      title,
      gde,
      showOnSite,
      topic,
      location,
    } = request.body as any;

    if (
      !isOptionalString(key) ||
      typeof id !== "string" ||
      !id.trim() ||
      !isOptionalString(companyTitle) ||
      !isOptionalString(mini_bio) ||
      typeof name !== "string" ||
      !name.trim() ||
      !isOptionalString(photo) ||
      !isOptionalString(tech) ||
      !isOptionalString(title) ||
      typeof gde !== "boolean" ||
      typeof showOnSite !== "boolean" ||
      !isOptionalString(topic) ||
      !isOptionalString(location)
    ) {
      response.status(400).json({ error: "Invalid speaker payload" });
      return;
    }

    createSpeaker({
      key: key ?? "",
      id,
      companyTitle: companyTitle ?? "",
      mini_bio: mini_bio ?? "",
      name,
      photo: photo ?? "",
      tech: tech ?? "",
      title: title ?? "",
      gde,
      showOnSite,
      topic: topic ?? "",
      location: location ?? "",
    })
      .then((speaker) => {
        response.json(speaker);
      })
      .catch((error) => {
        response.status(500).send(error);
      });
  } catch (error) {
    response.status(401).json({ error: "Invalid or expired admin token" });
  }
}
