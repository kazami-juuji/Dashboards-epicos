import { Card, Metric, Text, AreaChart, Badge, Flex } from "@tremor/react";

const data = [
  { date: "Ene", Ventas: 2890 },
  { date: "Feb", Ventas: 3356 },
  { date: "Mar", Ventas: 4890 },
];
const Prueba = () => {
  return (
    <div className="min-h-screen bg-slate-50 p-10">
      <Card className="max-w-md mx-auto rounded-2xl shadow-lg border-none ring-1 ring-slate-200">
        <Flex justifyContent="between">
          <div>
            <Text>Ventas Totales</Text>
            <Metric>$ 11,136</Metric>
          </div>
          <Badge color="emerald">Ventas OK</Badge>
        </Flex>
        <AreaChart
          className="h-44 mt-4"
          data={data}
          index="date"
          categories={["Ventas"]}
          colors={["blue"]}
          showXAxis={true}
          showGridLines={false}
        />
      </Card>
    </div>
  );
}
export default Prueba;