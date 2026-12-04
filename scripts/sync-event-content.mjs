import { createHash } from "node:crypto";
import {
  mkdir,
  readFile,
  readdir,
  rename,
  unlink,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { GoogleAuth } from "google-auth-library";
import { fileURLToPath } from "node:url";

const SHEETS_API = "https://sheets.googleapis.com/v4/spreadsheets";
const DRIVE_API = "https://www.googleapis.com/drive/v3/files";
const PUBLIC_DIR = path.resolve("public");
const SCHEDULE_RANGE_NAME = "Programação Completa";
const SPEAKER_RANGE_NAME = "Palestrantes";
const DEFAULT_SPEAKER_PHOTO = "/speakers/aDefinir.webp";

const normalize = (value) =>
  String(value ?? "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const slugify = (value) =>
  normalize(value).replace(/\s+/g, "-").replace(/^-|-$/g, "");

const safePathSegment = (value) => {
  const segment = String(value).replace(/[^a-zA-Z0-9_-]/g, "_");
  if (!segment || segment === "." || segment === "..") {
    throw new Error("Identificador de palestrante inválido para caminho de arquivo.");
  }
  return segment;
};

const cellText = (row, column) => String(row?.[column] ?? "").trim();

const parseTimeRange = (value) => {
  const match = /^\s*(\d{1,2}:\d{2})\s*[-–—]\s*(\d{1,2}:\d{2})\s*$/.exec(
    String(value ?? "")
  );
  if (!match) return null;
  const isValidTime = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours <= 23 && minutes <= 59;
  };
  return isValidTime(match[1]) && isValidTime(match[2])
    ? { start: match[1], end: match[2] }
    : null;
};

const minutesAfterMidnight = (time) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const parseBoolean = (value, rowNumber, fieldName) => {
  const normalized = normalize(value);
  if (["sim", "s", "yes", "y", "true", "1", "publicado"].includes(normalized)) {
    return true;
  }
  if (
    ["", "nao", "n", "no", "false", "0", "rascunho", "nao publicado"].includes(
      normalized
    )
  ) {
    return false;
  }
  throw new Error(
    `Palestrantes, linha ${rowNumber}: valor inválido em "${fieldName}". Use Sim ou Não.`
  );
};

const findHeaderRow = (rows) => {
  const index = rows.findIndex((row) => {
    const labels = row.map(normalize);
    return labels.includes("nome") && labels.includes("bio");
  });
  if (index < 0) {
    throw new Error(
      'Não encontrei a linha de cabeçalhos na aba "Palestrantes" (precisa conter Nome e Bio).'
    );
  }
  return index;
};

const getColumnMap = (headers) =>
  new Map(headers.map((header, index) => [normalize(header), index]));

const requiredColumn = (columns, label) => {
  const index = columns.get(normalize(label));
  if (index === undefined) {
    throw new Error(
      `A aba "Palestrantes" precisa ter a coluna "${label}".`
    );
  }
  return index;
};

const optionalValue = (row, columns, label) => {
  const column = columns.get(normalize(label));
  return column === undefined ? "" : cellText(row, column);
};

export function parseSpeakers(rows) {
  const headerIndex = findHeaderRow(rows);
  const columns = getColumnMap(rows[headerIndex]);
  const nameColumn = requiredColumn(columns, "Nome");
  const titleColumn = requiredColumn(columns, "Título da palestra");
  const publicationColumn = requiredColumn(columns, "Publicado?");

  const allSpeakers = [];
  const publishedIds = new Set();

  rows.slice(headerIndex + 1).forEach((row, offset) => {
    const rowNumber = headerIndex + offset + 2;
    const name = cellText(row, nameColumn);
    if (!name) return;

    const id = slugify(name);
    if (!id) {
      throw new Error(
        `Palestrantes, linha ${rowNumber}: não consegui gerar um identificador para "${name}".`
      );
    }

    const published = parseBoolean(
      cellText(row, publicationColumn),
      rowNumber,
      "Publicado?"
    );
    const title = cellText(row, titleColumn);
    const photoSource = optionalValue(row, columns, "Link da foto");

    if (publishedIds.has(id)) {
      throw new Error(
        `Palestrantes, linha ${rowNumber}: há mais de um registro publicado para "${name}". Deixe apenas um registro como publicado.`
      );
    }
    if (published) publishedIds.add(id);

    const linkedin = optionalValue(row, columns, "LinkedIn");
    const gde = normalize(optionalValue(row, columns, "GDE?"));
    const activityType = optionalValue(row, columns, "Tipo da atividade");

    allSpeakers.push({
      id,
      name,
      title,
      tech: optionalValue(row, columns, "Trilha"),
      topic: optionalValue(row, columns, "Assunto"),
      content: optionalValue(row, columns, "Descrição da palestra"),
      mini_bio: optionalValue(row, columns, "Bio"),
      companyTitle: optionalValue(row, columns, "Título profissional"),
      company: optionalValue(row, columns, "Empresa"),
      gde: ["sim", "s", "yes", "true", "1"].includes(gde),
      showOnSite: published,
      activityType,
      level: optionalValue(row, columns, "Nível"),
      mentorExperience: optionalValue(
        row,
        columns,
        "Experiência como mentor(a)"
      ),
      partnerCommunity: optionalValue(
        row,
        columns,
        "Comunidade parceira (Você faz parte de alguma comunidade de tecnologia e gostaria que ela fosse considerada parceira do evento?)"
      ),
      isMentor: normalize(activityType).includes("mentoria"),
      photoSource,
      photo: photoSource ? "" : DEFAULT_SPEAKER_PHOTO,
      social_media: {
        instagram: "",
        twitter: "",
        linkedIn: linkedin,
        github: "",
        website: "",
        slide: "",
      },
    });
  });

  const publishedSpeakers = allSpeakers.filter((speaker) => speaker.showOnSite);
  return { allSpeakers, publishedSpeakers };
}

const speakerMatches = (text, speakers) => {
  const normalizedText = ` ${normalize(text)} `;
  const nameMatches = speakers
    .filter((speaker) =>
      normalizedText.includes(` ${normalize(speaker.name)} `)
    )
    .sort(
      (left, right) =>
        Number(right.showOnSite) - Number(left.showOnSite) ||
        normalize(right.name).length - normalize(left.name).length
    );
  if (nameMatches.length > 0) return nameMatches;

  const titleMatches = speakers.filter(
    (speaker) =>
      speaker.showOnSite &&
      speaker.title &&
      normalizedText.includes(` ${normalize(speaker.title)} `)
  );
  const uniqueIds = new Set(titleMatches.map((speaker) => speaker.id));
  return uniqueIds.size === 1 ? titleMatches : [];
};

const isNonSpeakerSession = (text) =>
  /^(credenciamento|cafe|café|networking|abertura|deslocamento|almoco|almoço|coffee break|encerramento|intervalo|mentoria coletiva)\b/i.test(
    text
  );

const parseSessionCell = (value, speakers, rowNumber, track) => {
  const text = String(value ?? "").trim();
  if (!text || text === "-") return null;

  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const unlistedPresenterLines = lines.filter((line) =>
    /^Pessoas sem perfil\s*:/i.test(line)
  );
  if (unlistedPresenterLines.length > 1) {
    throw new Error(
      `Programação Completa, linha ${rowNumber}, trilha "${track}": use apenas uma linha "Pessoas sem perfil:".`
    );
  }
  const presenters = unlistedPresenterLines.length
    ? unlistedPresenterLines[0]
        .replace(/^Pessoas sem perfil\s*:/i, "")
        .split(";")
        .map((name) => name.trim())
        .filter(Boolean)
    : [];
  if (unlistedPresenterLines.length && presenters.length === 0) {
    throw new Error(
      `Programação Completa, linha ${rowNumber}, trilha "${track}": informe os nomes após "Pessoas sem perfil:", separados por ponto e vírgula.`
    );
  }
  const speakerText = lines
    .filter((line) => !/^Pessoas sem perfil\s*:/i.test(line))
    .join("\n");
  const matchedSpeakers = speakerMatches(speakerText, speakers);
  const uniqueSpeakers = matchedSpeakers.filter(
    (speaker, index, matches) =>
      matches.findIndex((candidate) => candidate.id === speaker.id) === index
  );

  if (
    uniqueSpeakers.length === 0 &&
    presenters.length === 0 &&
    !isNonSpeakerSession(speakerText)
  ) {
    throw new Error(
      `Programação Completa, linha ${rowNumber}, trilha "${track}": não consegui associar o nome do palestrante. Revise o texto da célula.`
    );
  }

  const titleLine = lines[0] ?? text;
  const topic = uniqueSpeakers.reduce(
    (result, speaker) =>
      result.replace(new RegExp(speaker.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"), ""),
    titleLine
  ).replace(/[–—,:;\s]+$/g, "").trim();

  const title = topic || titleLine;
  const onlyMetadata = /^(keynote|palestra|workshop|painel)$/i.test(title);
  return {
    title: onlyMetadata ? speakerText : title,
    speakers: uniqueSpeakers,
    presenters,
  };
};

export function parseSchedule(rows, allSpeakers) {
  const publishedById = new Map(
    allSpeakers
      .filter((speaker) => speaker.showOnSite)
      .map((speaker) => [speaker.id, speaker])
  );
  const headerIndex = rows.findIndex((row) => {
    if (parseTimeRange(cellText(row, 1))) return false;
    return row.slice(2, 8).filter((value) => String(value ?? "").trim()).length >= 3;
  });
  if (headerIndex < 0) {
    throw new Error(
      'Não encontrei a linha de trilhas na aba "Programação Completa".'
    );
  }

  const trackCells = rows[headerIndex].slice(2, 8);
  const lastTrackIndex = trackCells.reduce(
    (lastIndex, value, index) =>
      String(value ?? "").trim() ? index : lastIndex,
    -1
  );
  const tracks = trackCells.slice(0, lastTrackIndex + 1).map((value, index) => ({
    room: String(index + 1),
    name: String(value ?? "").trim(),
  }));
  if (tracks.some((track) => !track.name)) {
    throw new Error(
      'A linha de trilhas da aba "Programação Completa" tem espaços vazios entre as trilhas.'
    );
  }

  const schedule = [];
  rows.forEach((row, rowIndex) => {
    const time = parseTimeRange(cellText(row, 1));
    if (!time) return;
    const rowNumber = rowIndex + 1;
    if (minutesAfterMidnight(time.end) <= minutesAfterMidnight(time.start)) {
      throw new Error(
        `Programação Completa, linha ${rowNumber}: horário final deve ser posterior ao inicial.`
      );
    }

    const speeches = [];
    row.slice(2, 8).forEach((value, offset) => {
      const track = rowIndex > headerIndex ? tracks[offset] : null;
      if (rowIndex > headerIndex && String(value ?? "").trim() && !track) {
        throw new Error(
          `Programação Completa, linha ${rowNumber}: há uma sessão sem trilha configurada na linha de cabeçalhos.`
        );
      }
      const session = parseSessionCell(
        value,
        allSpeakers,
        rowNumber,
        track?.name ?? "geral"
      );
      if (!session) return;

      const speakerIds = session.speakers.map((speaker) => {
        const source = publishedById.get(speaker.id);
        if (!speaker.showOnSite || !source?.showOnSite) {
          throw new Error(
            `Programação Completa, linha ${rowNumber}: "${speaker.name}" aparece na agenda, mas não está marcado como publicado na aba "Palestrantes".`
          );
        }
        return speaker.id;
      });

      speeches.push({
        room: track?.room ?? "",
        track: track?.name ?? "",
        topic: session.title,
        ...(session.presenters.length > 0
          ? { presenters: session.presenters }
          : {}),
        ...(speakerIds.length > 0
          ? {
              speaker_id: speakerIds[0],
              speakers: speakerIds.map((speakerId) => ({
                speaker_id: speakerId,
                start: time.start,
                end: time.end,
              })),
            }
          : {}),
      });
    });

    if (speeches.length > 0) {
      schedule.push({ start: time.start, end: time.end, speeches });
    }
  });

  if (schedule.length === 0) {
    throw new Error('A aba "Programação Completa" não contém horários válidos.');
  }

  return schedule;
}

const driveFileId = (url) => {
  const value = String(url ?? "").trim();
  const match =
    /drive\.google\.com\/file\/d\/([^/?#]+)/i.exec(value) ??
    /[?&]id=([^&#]+)/i.exec(value);
  if (match) return match[1];
  if (/^[A-Za-z0-9_-]{20,}$/.test(value)) return value;
  throw new Error("Link de foto do Drive inválido.");
};

const fileExtension = (mimeType) => {
  const extensions = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
  };
  const extension = extensions[mimeType];
  if (!extension) {
    throw new Error(`Formato de imagem não suportado (${mimeType}). Use JPG, PNG ou WebP.`);
  }
  return extension;
};

const googleRequest = async (client, url, responseType) =>
  client.request({
    url,
    timeout: 30_000,
    ...(responseType ? { responseType } : {}),
  });

const writeAtomically = async (filePath, content) => {
  await mkdir(path.dirname(filePath), { recursive: true });
  const tempPath = `${filePath}.${process.pid}.tmp`;
  await writeFile(tempPath, content);
  await rename(tempPath, filePath);
};

const hasSameContent = async (filePath, content) => {
  try {
    const existing = await readFile(filePath);
    return createHash("sha256").update(existing).digest("hex") ===
      createHash("sha256").update(content).digest("hex");
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
};

const matchesChecksum = async (filePath, checksum) => {
  try {
    const existing = await readFile(filePath);
    return createHash("md5").update(existing).digest("hex") === checksum;
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
};

const readMediaManifest = async (filePath) => {
  try {
    return JSON.parse(await readFile(filePath, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return { speakers: {} };
    throw new Error(`Não consegui ler o manifesto local de fotos: ${error.message}`);
  }
};

const isDriveFileUnavailable = (error) =>
  [403, 404].includes(error?.response?.status);

const setDefaultSpeakerPhoto = (speaker, reason) => {
  console.warn(
    `Aviso: ${reason} para "${speaker.name}". Usando a imagem padrão.`
  );
  speaker.photo = DEFAULT_SPEAKER_PHOTO;
};

const downloadSpeakerPhotos = async (client, speakers, edition) => {
  const manifestPath = path.resolve(
    ".cache",
    `event-media-${edition}.json`
  );
  const previousManifest = await readMediaManifest(manifestPath);
  const manifest = { edition, speakers: {} };
  let changed = false;
  for (const speaker of speakers) {
    if (!speaker.photoSource) continue;

    let fileId;
    try {
      fileId = driveFileId(speaker.photoSource);
    } catch {
      setDefaultSpeakerPhoto(
        speaker,
        "o link da foto não é um arquivo do Google Drive reconhecido"
      );
      continue;
    }

    let metadata;
    try {
      const response = await googleRequest(
        client,
        `${DRIVE_API}/${encodeURIComponent(fileId)}?fields=id,name,mimeType,size,md5Checksum`
      );
      metadata = response.data;
    } catch (error) {
      if (isDriveFileUnavailable(error)) {
        setDefaultSpeakerPhoto(
          speaker,
          "a foto não está acessível pela conta de serviço"
        );
        continue;
      }
      throw new Error(
        `Não consegui ler a foto de "${speaker.name}" no Drive. Compartilhe o arquivo com a conta de serviço do workflow.`
      );
    }

    fileExtension(metadata.mimeType);
    if (
      !Number.isFinite(Number(metadata.size)) ||
      Number(metadata.size) <= 0 ||
      Number(metadata.size) > 10 * 1024 * 1024
    ) {
      throw new Error(
        `Não consegui validar o tamanho da foto de "${speaker.name}" ou ela excede 10 MB.`
      );
    }
    const speakerFileId = safePathSegment(speaker.id);
    const photoPath = `/event-media/${edition}/speakers/${speakerFileId}.webp`;
    const target = path.join(PUBLIC_DIR, photoPath.slice(1));
    const sourceHash = createHash("sha256").update(fileId).digest("hex");
    const previous = previousManifest.speakers?.[speaker.id];
    const unchanged =
      metadata.md5Checksum &&
      previous?.sourceHash === sourceHash &&
      previous?.checksum === metadata.md5Checksum &&
      previous?.photoPath === photoPath &&
      previous?.outputChecksum &&
      (await matchesChecksum(target, previous.outputChecksum));
    let checksum = metadata.md5Checksum ?? "";
    let outputChecksum = previous?.outputChecksum ?? "";
    if (!unchanged) {
      let media;
      try {
        const response = await googleRequest(
          client,
          `${DRIVE_API}/${encodeURIComponent(fileId)}?alt=media`,
          "arraybuffer"
        );
        media = Buffer.from(response.data);
      } catch (error) {
        if (isDriveFileUnavailable(error)) {
          setDefaultSpeakerPhoto(
            speaker,
            "a foto não está acessível pela conta de serviço"
          );
          continue;
        }
        throw new Error(
          `Não consegui baixar a foto de "${speaker.name}" no Drive.`
        );
      }
      if (media.length > 10 * 1024 * 1024) {
        throw new Error(`A foto de "${speaker.name}" excede o limite de 10 MB.`);
      }
      checksum ||= createHash("md5").update(media).digest("hex");
      const optimizedMedia = await sharp(media)
        .rotate()
        .resize(256, 256, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 74, effort: 4 })
        .toBuffer();
      outputChecksum = createHash("md5").update(optimizedMedia).digest("hex");
      if (!(await hasSameContent(target, optimizedMedia))) {
        await writeAtomically(target, optimizedMedia);
        changed = true;
      }
    }

    manifest.speakers[speaker.id] = {
      sourceHash,
      checksum,
      outputChecksum,
      photoPath,
    };
    speaker.photo = photoPath;
    delete speaker.photoSource;
  }

  const photoDirectory = path.resolve(
    PUBLIC_DIR,
    "event-media",
    edition,
    "speakers"
  );
  let existingFiles = [];
  try {
    existingFiles = await readdir(photoDirectory, { withFileTypes: true });
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const activePhotos = new Set(
    Object.values(manifest.speakers).map((speaker) =>
      path.basename(speaker.photoPath)
    )
  );
  for (const file of existingFiles) {
    if (
      file.isFile() &&
      /^[a-z0-9-]+\.(?:jpg|png|webp)$/.test(file.name) &&
      !activePhotos.has(file.name)
    ) {
      await unlink(path.join(photoDirectory, file.name));
      changed = true;
    }
  }

  const manifestJson = Buffer.from(
    `${JSON.stringify(
      {
        edition,
        speakers: Object.fromEntries(
          Object.entries(manifest.speakers).sort(([left], [right]) =>
            left.localeCompare(right)
          )
        ),
      },
      null,
      2
    )}\n`
  );
  await writeAtomically(manifestPath, manifestJson);
  const cacheKey = `event-media-${edition}-${createHash("sha256")
    .update(manifestJson)
    .digest("hex")}`;
  if (process.env.GITHUB_OUTPUT) {
    await writeFile(process.env.GITHUB_OUTPUT, `cache_key=${cacheKey}\n`, {
      flag: "a",
    });
  }
  return changed;
};

const fetchSheetValues = async (client, spreadsheetId, range) => {
  const url = `${SHEETS_API}/${encodeURIComponent(
    spreadsheetId
  )}/values/${encodeURIComponent(range)}?valueRenderOption=FORMATTED_VALUE`;
  const response = await googleRequest(client, url);
  return response.data.values ?? [];
};

const main = async () => {
  const spreadsheetId = process.env.EVENT_SPREADSHEET_ID;
  const serviceAccountJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const edition = process.env.EVENT_EDITION ?? "2026";

  if (!spreadsheetId) {
    throw new Error("EVENT_SPREADSHEET_ID não está configurada.");
  }
  if (!serviceAccountJson) {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_JSON não está configurada.");
  }
  if (!/^\d{4}$/.test(edition)) {
    throw new Error("EVENT_EDITION deve ser um ano com quatro dígitos.");
  }

  let credentials;
  try {
    credentials = JSON.parse(serviceAccountJson);
  } catch {
    throw new Error("GOOGLE_SERVICE_ACCOUNT_JSON não contém JSON válido.");
  }

  const auth = new GoogleAuth({
    credentials,
    scopes: [
      "https://www.googleapis.com/auth/spreadsheets.readonly",
      "https://www.googleapis.com/auth/drive.readonly",
    ],
  });
  const client = await auth.getClient();
  const speakersRows = await fetchSheetValues(
    client,
    spreadsheetId,
    `'${SPEAKER_RANGE_NAME}'!A:Z`
  );
  const scheduleRows = await fetchSheetValues(
    client,
    spreadsheetId,
    `'${SCHEDULE_RANGE_NAME}'!A:Z`
  );

  const { allSpeakers, publishedSpeakers } = parseSpeakers(speakersRows);
  const schedule = parseSchedule(scheduleRows, allSpeakers);
  let changed = await downloadSpeakerPhotos(
    client,
    publishedSpeakers,
    edition
  );
  const content = {
    edition,
    speakers: publishedSpeakers.map(({ photoSource, ...speaker }) => speaker),
    schedule,
  };
  const contentJson = Buffer.from(`${JSON.stringify(content, null, 2)}\n`);
  const currentJson = Buffer.from(
    `${JSON.stringify({ edition, content: `/data/${edition}.json` }, null, 2)}\n`
  );

  const editionPath = path.join(PUBLIC_DIR, "data", `${edition}.json`);
  const currentPath = path.join(PUBLIC_DIR, "data", "current.json");
  if (!(await hasSameContent(editionPath, contentJson))) {
    await writeAtomically(editionPath, contentJson);
    changed = true;
  }
  if (!(await hasSameContent(currentPath, currentJson))) {
    await writeAtomically(currentPath, currentJson);
    changed = true;
  }
  if (process.env.GITHUB_OUTPUT) {
    await writeFile(
      process.env.GITHUB_OUTPUT,
      `changed=${changed}\n`,
      { flag: "a" }
    );
  }

  console.log(
    `Conteúdo ${edition} sincronizado: ${publishedSpeakers.length} palestrantes, ${schedule.length} horários. Alterações: ${changed ? "sim" : "não"}.`
  );
};

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  main().catch((error) => {
    console.error(`Falha na sincronização do conteúdo: ${error.message}`);
    process.exitCode = 1;
  });
}
