import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>   
      <Text style={styles.titulo}>Ihh mamãe</Text>
      <Button title='CLique aqui'
      onPress={() => alert('Você é um viado')}></Button>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#77b2c5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  titulo: {
    fontSize: 60,
    color : 'blue',
    alignItems: 'center',
    justifyContent: 'center',
  }
});
