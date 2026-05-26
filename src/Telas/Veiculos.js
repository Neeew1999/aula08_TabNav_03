import { View, Text, FlatList, StyleSheet } from 'react-native';

const carros = [
  { id: '1', modelo: 'Toyota Corolla', ano: '2023', cor: 'Prata', motor: '2.0 Flex' },
  { id: '2', modelo: 'Honda Civic', ano: '2022', cor: 'Preto', motor: '1.5 Turbo' },
  { id: '3', modelo: 'Volkswagen Golf', ano: '2023', cor: 'Branco', motor: '1.4 TSI' },
  { id: '4', modelo: 'Chevrolet Onix', ano: '2024', cor: 'Vermelho', motor: '1.0 Turbo' },
  { id: '5', modelo: 'Hyundai HB20', ano: '2023', cor: 'Azul', motor: '1.0 Turbo' },
  { id: '6', modelo: 'Ford Bronco', ano: '2024', cor: 'Laranja', motor: '2.7 EcoBoost' },
];

export default function Veiculos() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Veículos</Text>
      <FlatList
        data={carros}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.modelo}>{item.modelo}</Text>
            <Text style={styles.detalhe}>Ano: {item.ano}</Text>
            <Text style={styles.detalhe}>Cor: {item.cor}</Text>
            <Text style={styles.detalhe}>Motor: {item.motor}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingTop: 40,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#e94560',
    textAlign: 'center',
    marginBottom: 16,
  },
  lista: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#e94560',
  },
  modelo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  detalhe: {
    fontSize: 13,
    color: '#aaa',
  },
});
