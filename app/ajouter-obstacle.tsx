import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';

export default function EcranAjouterObstacle() {
  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');

  const obtenirPositionActuelle = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Erreur', 'Permission de localisation refusée');
        return;
      }

      const position = await Location.getCurrentPositionAsync({});
      setLatitude(position.coords.latitude.toString());
      setLongitude(position.coords.longitude.toString());
    } catch (erreur) {
      Alert.alert('Erreur', 'Impossible d\'obtenir la position actuelle');
    }
  };

  const sauvegarderObstacle = async () => {
    if (!nom.trim() || !description.trim()) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (latitude && longitude) {
      const lat = parseFloat(latitude);
      const lng = parseFloat(longitude);
      if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        Alert.alert('Erreur', 'Coordonnées GPS invalides');
        return;
      }
    }

    try {
      const obstaclesExistants = await AsyncStorage.getItem('obstacles');
      const obstacles = obstaclesExistants ? JSON.parse(obstaclesExistants) : [];
      
      const nouvelObstacle = {
        id: Date.now().toString(),
        nom: nom.trim(),
        description: description.trim(),
        latitude: latitude ? parseFloat(latitude) : undefined,
        longitude: longitude ? parseFloat(longitude) : undefined,
      };

      obstacles.push(nouvelObstacle);
      await AsyncStorage.setItem('obstacles', JSON.stringify(obstacles));
      
      Alert.alert('Succès', 'Obstacle ajouté avec succès', [
        { text: 'OK', onPress: () => router.back() }
      ]);
    } catch (erreur) {
      Alert.alert('Erreur', 'Impossible de sauvegarder l\'obstacle');
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <ThemedView style={styles.card}>
        <ThemedText style={styles.title}>Ajouter un obstacle</ThemedText>
        
        <ThemedView style={styles.fieldContainer}>
          <ThemedText style={styles.label}>Nom de l'obstacle *</ThemedText>
          <TextInput
            style={styles.input}
            value={nom}
            onChangeText={setNom}
            placeholder="Ex: Feu tricolore à démonter"
            placeholderTextColor="#9CA3AF"
            selectionColor="#3B82F6"
            underlineColorAndroid="transparent"
          />
        </ThemedView>

        <ThemedView style={styles.fieldContainer}>
          <ThemedText style={styles.label}>Description *</ThemedText>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Décrivez l'obstacle et les actions à effectuer"
            placeholderTextColor="#9CA3AF"
            selectionColor="#3B82F6"
            underlineColorAndroid="transparent"
            multiline
            numberOfLines={4}
          />
        </ThemedView>

        <ThemedView style={styles.fieldContainer}>
          <ThemedText style={styles.label}>Coordonnées GPS (optionnel)</ThemedText>
          
          <TouchableOpacity 
            style={styles.gpsButton}
            onPress={obtenirPositionActuelle}
          >
            <ThemedText style={styles.gpsButtonText}>📍 Obtenir ma position actuelle</ThemedText>
          </TouchableOpacity>

          <ThemedView style={styles.coordinatesContainer}>
            <ThemedView style={styles.coordinateField}>
              <ThemedText style={styles.coordinateLabel}>Latitude</ThemedText>
              <TextInput
                style={styles.coordinateInput}
                value={latitude}
                onChangeText={setLatitude}
                placeholder="Ex: 48.8566"
                placeholderTextColor="#9CA3AF"
                selectionColor="#3B82F6"
                underlineColorAndroid="transparent"
                keyboardType="numeric"
              />
            </ThemedView>
            
            <ThemedView style={styles.coordinateField}>
              <ThemedText style={styles.coordinateLabel}>Longitude</ThemedText>
              <TextInput
                style={styles.coordinateInput}
                value={longitude}
                onChangeText={setLongitude}
                placeholder="Ex: 2.3522"
                placeholderTextColor="#9CA3AF"
                selectionColor="#3B82F6"
                underlineColorAndroid="transparent"
                keyboardType="numeric"
              />
            </ThemedView>
          </ThemedView>
        </ThemedView>

        <TouchableOpacity 
          style={styles.saveButton}
          onPress={sauvegarderObstacle}
        >
          <ThemedText style={styles.saveButtonText}>Sauvegarder l'obstacle</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => router.back()}
        >
          <ThemedText style={styles.cancelButtonText}>Annuler</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ScrollView>
  );
}

const FIELD_BG = '#F3F4F6';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  card: {
    margin: 20,
    padding: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 32,
    color: '#1F2937',
    fontSize: 28,
    fontWeight: '700',
  },
  fieldContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 0,
    borderColor: 'transparent',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: FIELD_BG, // fond clair, sans bordure
    color: '#1F2937',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  gpsButton: {
    backgroundColor: '#10B981',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  gpsButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  coordinatesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  coordinateField: {
    flex: 1,
    marginHorizontal: 6,
  },
  coordinateLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 6,
    fontWeight: '500',
  },
  coordinateInput: {
    borderWidth: 0,
    borderColor: 'transparent',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    backgroundColor: FIELD_BG, // fond clair, sans bordure
    color: '#1F2937',
  },
  saveButton: {
    backgroundColor: '#3B82F6',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  cancelButton: {
    backgroundColor: '#6B7280',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
});
