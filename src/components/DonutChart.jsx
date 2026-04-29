import React from "react";
import { DonutChart, Card, Title } from "@tremor/react";

const chartdata = [
  { name: "SolarCells", amount: 4890 },
  { name: "Glass", amount: 2103 },
  { name: "JunctionBox", amount: 2050 },
  { name: "Adhesive", amount: 1300 },
  { name: "BackSheet", amount: 1100 },
  { name: "Frame", amount: 700 },
  { name: "Encapsulant", amount: 200 },
];

// Formateador de moneda
const valueFormatter = (number) => `$ ${Intl.NumberFormat("us").format(number).toString()}`;

const DonutChart1 = () => {
  return (
    
<Card className="max-w-md mx-auto">
  <Title className="text-center">Distribución de Materiales</Title>
  <DonutChart
    className="mt-6 h-80" // Le das la altura directamente al componente
    data={chartdata}
    category="amount"
    index="name"
    valueFormatter={valueFormatter}
    colors={["blue", "cyan", "indigo", "violet", "rose", "amber", "emerald"]}
  />
</Card>
  );
  
};

export default DonutChart1;
