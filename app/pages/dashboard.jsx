import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { LineChart, PieChart } from 'react-native-chart-kit';

export default function Dashboard() {

  const dadosGraficoLinha = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
             'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    datasets: [
      {
        data: [20, 30, 25, 16, 17, 28, 39, 10, 22, 23, 14, 30],
        color: (opacity = 1) => `rgba(26,71,251,${opacity})`,
        strokeWidth: 2
      }
    ],
    legend: ['Medições']
  };

  const dadosGraficoPizza = [
    {
      name: 'Airport',
      temp: 23,
      color: '#4515c9',
      legendFontColor: '#000',
      legendFontSize: 12,
    },
    {
      name: 'Esplanada',
      temp: 25,
      color: '#ff0800',
      legendFontColor: '#000',
      legendFontSize: 12,
    },
    {
      name: 'Centro',
      temp: 24,
      color: '#1a57ff',
      legendFontColor: '#000',
      legendFontSize: 12,
    }
  ];

  const larguraTela = Dimensions.get('window').width;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titulo}>
        Dashboard Meteorológico
      </Text>

      <Text style={styles.subtitulo}>
        Temperaturas ao longo do ano
      </Text>

      <LineChart
        data={dadosGraficoLinha}
        width={larguraTela - 20}
        height={220}
        yAxisSuffix="°"
        chartConfig={{
          backgroundColor: '#ffffff',
          backgroundGradientFrom: '#ffffff',
          backgroundGradientTo: '#ffffff',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0,122,255,${opacity})`,
          labelColor: (opacity = 1) => `rgba(0,0,0,${opacity})`,
        }}
        bezier
        style={styles.grafico}
      />

      <Text style={styles.subtitulo}>
        Temperatura por região
      </Text>

      <PieChart
        data={dadosGraficoPizza}
        width={larguraTela - 20}
        height={220}
        chartConfig={{
          color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
        }}
        accessor="temp"
        backgroundColor="transparent"
        paddingLeft="15"
        absolute
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF6FF',
    padding: 10,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#0A3D62',
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 10,
    color: '#0A3D62',
  },

  grafico: {
    borderRadius: 16,
    marginVertical: 8,
  },
});