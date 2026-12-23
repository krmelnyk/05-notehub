import axios from 'axios';
import type { Note, NewNote } from '../types/note';

interface FetchNotesParams {
  page: number;
  search: string;
}

interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const api = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: { Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}` },
});

export async function fetchNotes({
  page,
  search,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>('/notes', {
    params: { page, perPage: 12, search: search || undefined },
  });
  return data;
}

export async function createNote(note: NewNote): Promise<Note> {
  const { data } = await api.post<Note>('/notes', note);
  return data;
}

export async function deleteNote(id: Note['id']): Promise<Note> {
  const { data } = await api.delete<Note>(`/notes/${id}`);
  return data;
}
