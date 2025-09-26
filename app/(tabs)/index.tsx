import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

interface Obstacle {
  id: string;
  nom: string;
  description: string;
  latitude?: number;
  longitude?: number;
}

const contactsUtiles = [
  { nom: 'Gendarmerie', numero: '17' },
  { nom: 'Pompiers', numero: '18' },
  { nom: 'SAMU', numero: '15' },
  { nom: 'DDE (Direction Départementale Équipement)', numero: '01 23 87 25  10' },
  { nom: 'Préfecture', numero: '01 98 67 55 20' },
  { nom: 'Concessionnaire Autoroute', numero: '01 06 78 92 34' }
];

export default function EcranPrincipal() {
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);

  useEffect(() => {
    chargerObstacles();
  }, []);

  // Rafraîchir la liste quand on revient sur l'écran
  useFocusEffect(
    useCallback(() => {
      chargerObstacles();
    }, [])
  );

  const chargerObstacles = async () => {
    try {
      const obstaclesStockes = await AsyncStorage.getItem('obstacles');
      console.log('Obstacles stockés:', obstaclesStockes);
      if (obstaclesStockes) {
        const obstaclesParses = JSON.parse(obstaclesStockes);
        console.log('Obstacles parsés:', obstaclesParses);
        setObstacles(obstaclesParses);
      }
    } catch (erreur) {
      console.error('Erreur lors du chargement des obstacles:', erreur);
    }
  };

  const supprimerObstacle = async (id: string) => {
    Alert.alert(
      'Supprimer l\'obstacle',
      'Êtes-vous sûr de vouloir supprimer cet obstacle ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: async () => {
            const nouveauxObstacles = obstacles.filter(obstacle => obstacle.id !== id);
            setObstacles(nouveauxObstacles);
            await AsyncStorage.setItem('obstacles', JSON.stringify(nouveauxObstacles));
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.conteneur}>
      <ThemedView style={styles.section}>
        <ThemedText type="title" style={styles.titre}>Transport Exceptionnel</ThemedText>
        
        <TouchableOpacity 
          style={styles.boutonAjouter}
          onPress={() => router.push('/ajouter-obstacle')}
        >
          <ThemedText style={styles.texteBouton}>+ Ajouter un obstacle</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sousTitre}>Obstacles sur le parcours</ThemedText>
        {obstacles.length === 0 ? (
          <ThemedText style={styles.texteVide}>Aucun obstacle enregistré</ThemedText>
        ) : (
          obstacles.map((obstacle) => (
            <ThemedView key={obstacle.id} style={styles.carteObstacle}>
              <ThemedText style={styles.nomObstacle}>{obstacle.nom}</ThemedText>
              <ThemedText style={styles.descriptionObstacle}>{obstacle.description}</ThemedText>
              {obstacle.latitude && obstacle.longitude && (
                <ThemedText style={styles.coordonnees}>
                  📍 {obstacle.latitude.toFixed(4)}, {obstacle.longitude.toFixed(4)}
                </ThemedText>
              )}
              <TouchableOpacity 
                style={styles.boutonSupprimer}
                onPress={() => supprimerObstacle(obstacle.id)}
              >
                <ThemedText style={styles.texteSupprimer}>Supprimer</ThemedText>
              </TouchableOpacity>
            </ThemedView>
          ))
        )}
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sousTitre}>Contacts utiles</ThemedText>
        {contactsUtiles.map((contact, index) => (
          <ThemedView key={index} style={styles.carteContact}>
            <ThemedText style={styles.nomContact}>{contact.nom}</ThemedText>
            <ThemedText style={styles.numeroContact}>{contact.numero}</ThemedText>
          </ThemedView>
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  conteneur: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  section: {
    margin: 16,
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  titre: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#1a1a1a',
    fontSize: 24,
    fontWeight: '600',
  },
  sousTitre: {
    marginBottom: 16,
    color: '#2c3e50',
    fontSize: 18,
    fontWeight: '600',
  },
  boutonAjouter: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  texteBouton: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  texteVide: {
    textAlign: 'center',
    color: '#8e8e93',
    fontStyle: 'italic',
    fontSize: 16,
    padding: 20,
  },
  carteObstacle: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FF3B30',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  nomObstacle: {
    fontWeight: '600',
    fontSize: 16,
    color: '#1a1a1a',
    marginBottom: 6,
  },
  descriptionObstacle: {
    color: '#3c3c43',
    marginBottom: 8,
    lineHeight: 20,
  },
  coordonnees: {
    fontSize: 13,
    color: '#8e8e93',
    marginBottom: 12,
    backgroundColor: '#f2f2f7',
    padding: 8,
    borderRadius: 6,
  },
  boutonSupprimer: {
    backgroundColor: '#FF3B30',
    padding: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  texteSupprimer: {
    color: 'white',
    fontSize: 13,
    fontWeight: '500',
  },
  carteContact: {
    backgroundColor: '#f0f9ff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#34C759',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  nomContact: {
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
    fontSize: 16,
  },
  numeroContact: {
    color: '#34C759',
    fontSize: 16,
    fontWeight: '500',
  },
});