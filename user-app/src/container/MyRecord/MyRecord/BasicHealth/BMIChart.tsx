import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LineChart, PieChart } from 'react-native-chart-kit';

const BMIChart = ({ bmiData }) => {
  if (!bmiData) {
    return <Text>No data available</Text>;
  }

  const bmiValue = parseFloat(bmiData.value);

  const chartData = [
    {
      name: 'BMI',
      population: bmiValue,
      color:
        bmiValue < 18.5
          ? 'gray'
          : bmiValue >= 18.5 && bmiValue <= 24.9
          ? 'green'
          : bmiValue >= 25 && bmiValue <= 29.9
          ? 'orange'
          : 'red',
      legendFontColor: '#7F7F7F',
      legendFontSize: 15,
    },
  ];

  const referenceData = bmiData.referenceValue.map((reference) => ({
    name: reference.name,
    population: parseFloat(reference.value.split('-')[0]),
    color: reference.color,
    legendFontColor: '#7F7F7F',
    legendFontSize: 15,
  }));

  const allData = [...chartData, ...referenceData];

  return (
    <View>
    <Text>Bezier Line Chart</Text>
    <LineChart
      data={{
        labels: ["January", "February", "March", "April", "May", "June"],
        datasets: [
          {
            data: [
              Math.random() * 100,
              Math.random() * 100,
              Math.random() * 100,
              Math.random() * 100,
              Math.random() * 100,
              Math.random() * 100
            ]
          }
        ]
      }}
      width={Dimensions.get("window").width} // from react-native
      height={220}
      yAxisLabel="$"
      yAxisSuffix="k"
      yAxisInterval={1} // optional, defaults to 1
      chartConfig={{
        backgroundColor: "#e26a00",
        backgroundGradientFrom: "#fb8c00",
        backgroundGradientTo: "#ffa726",
        decimalPlaces: 2, // optional, defaults to 2dp
        color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
        labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
        style: {
          borderRadius: 16
        },
        propsForDots: {
          r: "6",
          strokeWidth: "2",
          stroke: "#ffa726"
        }
      }}
      bezier
      style={{
        marginVertical: 8,
        borderRadius: 16
      }}
    />
  </View>
  );
};

export default BMIChart;
