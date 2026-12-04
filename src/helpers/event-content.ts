import { readFile } from "node:fs/promises";
import path from "node:path";
import fallbackSpeakers from "../hooks/useSpeakers";
import fallbackSchedule from "../hooks/useSchedule";
import { Schedule } from "models/schedule";
import { Speaker } from "models/speaker";

interface EventContent {
  edition: string;
  speakers: Speaker[];
  schedule: Schedule[];
}

const getEdition = () => process.env.EVENT_EDITION ?? "2026";

export async function getEventContentForBuild(): Promise<EventContent> {
  const edition = getEdition();
  const contentPath = path.join(
    process.cwd(),
    "public",
    "data",
    `${edition}.json`
  );

  let serializedContent: string;
  try {
    serializedContent = await readFile(contentPath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }

    return {
      edition,
      speakers: fallbackSpeakers,
      schedule: fallbackSchedule,
    };
  }

  const content = JSON.parse(serializedContent) as Partial<EventContent>;
  if (
    content.edition !== edition ||
    !Array.isArray(content.speakers) ||
    !Array.isArray(content.schedule)
  ) {
    throw new Error(`Conteúdo estático inválido para a edição ${edition}.`);
  }

  return {
    edition,
    speakers: content.speakers,
    schedule: content.schedule,
  };
}
