import axios from "axios";
import type { Note, NewNote } from "@/types/note";

interface FetchNotesParams {
  search: string;
  page: number;
}

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const NOTES_URL = "https://notehub-public.goit.study/api/notes";
const TOKEN = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

export async function fetchNotes({
  search,
  page,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const response = await axios.get<FetchNotesResponse>(NOTES_URL, {
    params: { page, perPage: 12, search },
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return response.data;
}

export async function createNote(newNote: NewNote): Promise<Note> {
  const response = await axios.post<Note>(NOTES_URL, newNote, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return response.data;
}

export async function deleteNote(id: string): Promise<Note> {
  const response = await axios.delete<Note>(`${NOTES_URL}/${id}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return response.data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const response = await axios.get<Note>(`${NOTES_URL}/${id}`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });
  return response.data;
}
