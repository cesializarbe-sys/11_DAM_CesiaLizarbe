import React from 'react';
import { StyleSheet, Text, View, Button, Alert, SafeAreaView } from 'react-native';

export default function App() {
  const mostrarSaludo = () => {
    Alert.alert('¡Hola!', 'Gracias por saludar a Cesia 🎮');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.saludo}>Hola Mundo 🎮</Text>

        <Text style={styles.nombre}>Cesia Belen Lizarbe Mesajil</Text>

        <Text style={styles.info}>Carrera: Análisis de Sistemas Empresariales</Text>
        <Text style={styles.info}>Ciclo académico: IV</Text>
        <Text style={styles.info}>Edad: 18 años</Text>

        <View style={styles.botonContainer}>
          <Button title="Saludar" onPress={mostrarSaludo} color="#6C63FF" />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E2F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#2A2A40',
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    width: '85%',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  saludo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 15,
    textAlign: 'center',
  },
  nombre: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  info: {
    fontSize: 16,
    color: '#B0B0D0',
    marginBottom: 6,
    textAlign: 'center',
  },
  botonContainer: {
    marginTop: 20,
    width: '80%',
    borderRadius: 10,
    overflow: 'hidden',
  },
});