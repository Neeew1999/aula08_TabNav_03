import { View, Text, SectionList, StyleSheet } from 'react-native';

const servicos = [
  {
    title: 'Em Dia',
    data: [
      { item: 'Troca de Óleo', info: 'Óleo 5W30 sintético', data: '10/01/2026' },
      { item: 'Filtro de Ar', info: 'Filtro original', data: '10/01/2026' },
      { item: 'Alinhamento', info: 'Quatro rodas', data: '15/02/2026' },
    ],
  },
  {
    title: 'Pendentes',
    data: [
      { item: 'Balanceamento', info: 'Quatro rodas', data: 'Atrasado' },
      { item: 'Pastilha de Freio', info: 'Dianteira e traseira', data: 'Atrasado' },
    ],
  },
  {
    title: 'Próximas Revisões',
    data: [
      { item: 'Troca de Pneus', info: 'Todos os pneus', data: '07/2026' },
      { item: 'Revisão 50.000 km', info: 'Revisão completa', data: '12/2026' },
    ],
  },
];

export default function Revisao() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Revisão</Text>
      <SectionList
        sections={servicos}
        keyExtractor={(item, index) => item.item + index}
        contentContainerStyle={styles.lista}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.secaoTitulo}>{title}</Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.itemNome}>{item.item}</Text>
            <Text style={styles.detalhe}>{item.info}</Text>
            <Text style={[styles.detalhe, item.data === 'Atrasado' && styles.atrasado]}>
              {item.data}
            </Text>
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
    marginBottom: 8,
  },
  lista: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  secaoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e94560',
    marginTop: 14,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#0f3460',
  },
  itemNome: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 2,
  },
  detalhe: {
    fontSize: 12,
    color: '#aaa',
  },
  atrasado: {
    color: '#e94560',
    fontWeight: 'bold',
  },
});
