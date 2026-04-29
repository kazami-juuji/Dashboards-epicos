import React from "react";
import { AreaChart, Card, Title, Text, Flex, Badge } from "@tremor/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";

const chartdata = [
    { Capitulo: "Cap_2000", DEAP: 2560200, DEDA: 2780750, DEGO: 1000000 },
    { Capitulo: "Cap_3000", DEAP: 1560200, DEDA: 3780750, DEGO: 1000000 },
    { Capitulo: "Cap_4000", DEAP: 2810200, DEDA: 1210750, DEGO: 1000000 },
    { Capitulo: "Cap_5000", DEAP: 2010200, DEDA: 2080710, DEGO: 1000000 }
];

const valueFormatter = (number) => `$ ${Intl.NumberFormat("us").format(number).toString()}`;

const AreaChartHero = () => {
    return (
        <Card className="max-w-4xl mx-auto rounded-2xl shadow-sm border-none ring-1 ring-slate-200 p-6 bg-white">
            {/* Encabezado del Gráfico */}
            <header className="mb-6">
                <Flex justifyContent="between" alignItems="center">
                    <div>
                        <Title className="text-xl font-bold text-slate-800">Comparativa de Capítulos</Title>
                        <Text className="text-slate-500">Distribución de presupuesto DEAP vs DEDA</Text>
                    </div>
                    <Badge icon={() => <FontAwesomeIcon icon={faArrowTrendUp} />} color="indigo">
                        Análisis Activo
                    </Badge>
                </Flex>
            </header>

            {/* El Gráfico con diseño mejorado */}
            <AreaChart
                className="h-80 mt-12"
                data={chartdata}
                index="Capitulo"
                categories={["DEAP", "DEDA", "DEGO"]}
                colors={["rose", "cyan"]}
                valueFormatter={valueFormatter}
                yAxisWidth={100} // Espacio para que no se corten los millones ($)
                showAnimation={true} // Animación suave al cargar
                showLegend={true}    // Mostrar qué es cada color
                showGridLines={true} // Líneas de referencia sutiles
                curveType="monotone" // Curvas suaves (puedes usar "linear" si prefieres recto)
            />

            {/* Pie de gráfico informativo */}
            <footer className="mt-6 pt-4 border-t border-slate-100">
                <Text className="text-xs text-slate-400 text-center">
                    Última actualización: {new Date().toLocaleDateString()}
                </Text>
            </footer>
        </Card>
    );
};

export default AreaChartHero;
