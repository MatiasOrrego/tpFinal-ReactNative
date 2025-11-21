import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Note } from '../../types/note';
import { getNoteById, deleteNote } from '../../utils/storage';

export default function NoteDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNote();
  }, [id]);

  const loadNote = async () => {
    if (!id) return;
    
    try {
      setLoading(true);
      const loadedNote = await getNoteById(id);
      setNote(loadedNote);
    } catch (error) {
      console.error('Error al cargar la nota:', error);
      Alert.alert('Error', 'No se pudo cargar la nota');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      '¿Eliminar nota?',
      '¿Estás seguro de que deseas eliminar esta nota? Esta acción no se puede deshacer.',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              if (id) {
                await deleteNote(id);
                Alert.alert('Éxito', 'Nota eliminada correctamente', [
                  {
                    text: 'OK',
                    onPress: () => router.back(),
                  },
                ]);
              }
            } catch (error) {
              console.error('Error al eliminar la nota:', error);
              Alert.alert('Error', 'No se pudo eliminar la nota');
            }
          },
        },
      ]
    );
  };

  const handleEdit = () => {
    if (id) {
      router.push(`/edit/${id}`);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#2196F3" />
      </View>
    );
  }

  if (!note) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Nota no encontrada</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: note.imageUri }} style={styles.image} />
        
        <View style={styles.content}>
          <Text style={styles.title}>{note.title}</Text>
          
          <View style={styles.dateContainer}>
            <Text style={styles.dateLabel}>Creada: </Text>
            <Text style={styles.date}>{formatDate(note.createdAt)}</Text>
          </View>
          
          {note.createdAt !== note.updatedAt && (
            <View style={styles.dateContainer}>
              <Text style={styles.dateLabel}>Última modificación: </Text>
              <Text style={styles.date}>{formatDate(note.updatedAt)}</Text>
            </View>
          )}
          
          <View style={styles.divider} />
          
          <Text style={styles.descriptionLabel}>Descripción</Text>
          <Text style={styles.description}>{note.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
          <Text style={styles.editButtonText}>✏️ Editar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>🗑️ Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  scrollContent: {
    paddingBottom: 80,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: '#e1e1e1',
  },
  content: {
    padding: 16,
    backgroundColor: '#1a1a1a',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF0000',
    marginBottom: 16,
  },
  dateContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  dateLabel: {
    fontSize: 14,
    color: '#FF0000',
    fontWeight: 'bold',
  },
  date: {
    fontSize: 14,
    color: '#cccccc',
  },
  divider: {
    height: 1,
    backgroundColor: '#FF0000',
    marginVertical: 16,
  },
  descriptionLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF0000',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#cccccc',
    lineHeight: 24,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#000000',
    borderTopWidth: 2,
    borderTopColor: '#FF0000',
  },
  button: {
    backgroundColor: '#FF0000',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  editButton: {
    flex: 1,
    backgroundColor: '#FF0000',
    padding: 16,
    borderRadius: 8,
    marginRight: 8,
  },
  editButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#660000',
    padding: 16,
    borderRadius: 8,
    marginLeft: 8,
    borderWidth: 1,
    borderColor: '#FF0000',
  },
  deleteButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  errorText: {
    fontSize: 18,
    color: '#FF0000',
    marginBottom: 16,
  },
});
