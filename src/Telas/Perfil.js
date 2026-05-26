import { View, Text, StyleSheet } from 'react-native';

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Perfil</Text>

      <View style={styles.avatar}>
        <Text style={styles.avatarTexto}>NC</Text>
      </View>

      <Text style={styles.nome}>New Cleiton dos Santos</Text>
      <Text style={styles.subtitulo}>Motorista desde 2018</Text>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Informações</Text>
        <Text style={styles.info}>CNH: Categoria B</Text>
        <Text style={styles.info}>Vencimento CNH: 12/2027</Text>
        <Text style={styles.info}>Cidade: Curitiba - PR</Text>
      </View>

      <View style={styles.secao}>
        <Text style={styles.secaoTitulo}>Estatísticas</Text>
        <Text style={styles.info}>Veículos cadastrados: 2</Text>
        <Text style={styles.info}>Revisões realizadas: 8</Text>
        <Text style={styles.info}>Km rodados este ano: 12.400 km</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    paddingTop: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e94560',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarTexto: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 13,
    color: '#aaa',
    marginBottom: 24,
  },
  secao: {
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 14,
    width: '100%',
    marginBottom: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#e94560',
  },
  secaoTitulo: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 8,
  },
  info: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 4,
  },
});
