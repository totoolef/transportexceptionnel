import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

export default function EcranInformations() {
  return (
    <ScrollView style={styles.conteneur}>
      <ThemedView style={styles.section}>
        <ThemedText type="title" style={styles.titre}>Informations</ThemedText>
        
        <ThemedView style={styles.carteInfo}>
          <ThemedText style={styles.titreInfo}>📱 Application Transport Exceptionnel</ThemedText>
          <ThemedText style={styles.texteInfo}>
            Cette application permet de gérer les obstacles rencontrés lors des transports exceptionnels.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.carteInfo}>
          <ThemedText style={styles.titreInfo}>🚛 Fonctionnalités</ThemedText>
          <ThemedText style={styles.texteInfo}>
            • Ajouter des obstacles avec description{'\n'}
            • Enregistrer les coordonnées GPS{'\n'}
            • Consulter les contacts utiles{'\n'}
            • Stockage hors ligne
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.carteInfo}>
          <ThemedText style={styles.titreInfo}>📍 Géolocalisation</ThemedText>
          <ThemedText style={styles.texteInfo}>
            L'application peut utiliser votre position GPS pour enregistrer automatiquement les coordonnées des obstacles.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.carteInfo}>
          <ThemedText style={styles.titreInfo}>💾 Stockage</ThemedText>
          <ThemedText style={styles.texteInfo}>
            Toutes les données sont stockées localement sur votre appareil et fonctionnent hors ligne.
          </ThemedText>
        </ThemedView>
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
  carteInfo: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    marginBottom: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  titreInfo: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  texteInfo: {
    color: '#3c3c43',
    lineHeight: 22,
    fontSize: 16,
  },
});