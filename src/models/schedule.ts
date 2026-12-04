export interface Schedule {
  start?: string;
  end?: string;
  speeches: {
    room: string;
    track?: string;
    topic?: string;
    presenters?: string[];
    speaker_id?: number | string;
    speakers?: {
      topic?: string;
      speaker_id?: number | string;
      start: string;
      end: string;
    }[];
  }[];
}
