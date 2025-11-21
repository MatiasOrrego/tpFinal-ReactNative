import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../types/note';

const NOTES_STORAGE_KEY = '@notes_app:notes';

// Obtener todas las notas
export const getAllNotes = async (): Promise<Note[]> => {
  try {
    const notesJson = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
    return notesJson ? JSON.parse(notesJson) : [];
  } catch (error) {
    console.error('Error al obtener las notas:', error);
    return [];
  }
};

// Obtener una nota por ID
export const getNoteById = async (id: string): Promise<Note | null> => {
  try {
    const notes = await getAllNotes();
    const note = notes.find((n) => n.id === id);
    return note || null;
  } catch (error) {
    console.error('Error al obtener la nota:', error);
    return null;
  }
};

// Guardar una nueva nota
export const saveNote = async (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>): Promise<Note> => {
  try {
    const notes = await getAllNotes();
    const now = new Date().toISOString();
    
    const newNote: Note = {
      ...note,
      id: Date.now().toString(),
      createdAt: now,
      updatedAt: now,
    };
    
    notes.push(newNote);
    await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    
    return newNote;
  } catch (error) {
    console.error('Error al guardar la nota:', error);
    throw error;
  }
};

// Actualizar una nota existente
export const updateNote = async (
  id: string,
  updates: Partial<Omit<Note, 'id' | 'createdAt'>>
): Promise<Note | null> => {
  try {
    const notes = await getAllNotes();
    const noteIndex = notes.findIndex((n) => n.id === id);
    
    if (noteIndex === -1) {
      return null;
    }
    
    const updatedNote: Note = {
      ...notes[noteIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    notes[noteIndex] = updatedNote;
    await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    
    return updatedNote;
  } catch (error) {
    console.error('Error al actualizar la nota:', error);
    throw error;
  }
};

// Eliminar una nota
export const deleteNote = async (id: string): Promise<boolean> => {
  try {
    const notes = await getAllNotes();
    const filteredNotes = notes.filter((n) => n.id !== id);
    
    if (filteredNotes.length === notes.length) {
      return false; // No se encontró la nota
    }
    
    await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(filteredNotes));
    return true;
  } catch (error) {
    console.error('Error al eliminar la nota:', error);
    throw error;
  }
};
