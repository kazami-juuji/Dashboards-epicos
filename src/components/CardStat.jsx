// import { Card, Metric, Text}from "@tremor/react";
//  const CardStat = () => {
//     return (
//         <Card
//             className="mx-auto max-w-ws"
//             decoration="top"
//             decorationColor="indigo"
//         >
//             <p className="text-tremor-default text-tremor-content dark:text-dark-tremor-content">Sales</p>
//             <p className="text-3x1 text-tremor-content-strong dark:text-dark-tremor-content-strong font-semibold">$45,000</p>
//         </Card>
//     )
    
//  }
//  export default CardStat;
import { Card } from "@tremor/react";

const CardStat = () => {
  return (
    <Card
      className="bg-sky-200 rounded-2xl mt-5 p-5 max-w-xl mx-auto shadow-lg"
      decoration="top"
      decorationColor="dark:indigo-500"
    >
      <p className="text-2xl text-gray-500  mb-2">Sales</p>
      <p className="text-indigo-500 text-4xl rounded-lg font-extrabold">$34,743</p>
    </Card>
  );
};

export default CardStat;
