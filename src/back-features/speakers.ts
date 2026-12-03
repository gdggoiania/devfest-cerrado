import db from "../utils/db";

const SPEAKERS_COLLECTION = "speakers";

interface SpeakerPayload {
  key: string;
  id: string;
  companyTitle: string;
  mini_bio: string;
  name: string;
  photo: string;
  tech: string;
  title: string;
  gde: boolean;
  showOnSite: boolean;
  topic: string;
  location: string;
}

const createSpeaker = async ({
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
}: SpeakerPayload) => {
  const data = {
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
  };

  if (key) {
    const speakerRef = db.collection(SPEAKERS_COLLECTION).doc(key);
    const existingSpeaker = await speakerRef.get();

    if (!existingSpeaker.exists) {
      throw new Error("Doc does not exist.");
    }

    await speakerRef.set(data, { merge: true });
    const speaker = await speakerRef.get();

    return {
      ...speaker.data(),
      key: speaker.id,
    };
  } else {
    const speakerRef = await db.collection(SPEAKERS_COLLECTION).add(data);
    const speaker = await speakerRef.get();

    return {
      ...speaker.data(),
      key: speaker.id,
    };
  }
};

const getSpeaker = async () => {
  const speakersQuerySnapshot = await db.collection(SPEAKERS_COLLECTION).get();
  const speakers: { key: string }[] = [];

  speakersQuerySnapshot.forEach((doc) =>
    speakers.push({
      ...doc.data(),
      key: doc.id,
    })
  );

  return speakers;
};

const deleteSpeaker = async (speakerId: string) => {
  if (!speakerId) throw new Error("id is blank");
  await db.collection(SPEAKERS_COLLECTION).doc(speakerId.toString()).delete();

  return {
    key: speakerId,
  };
};

export { createSpeaker, getSpeaker, deleteSpeaker };
