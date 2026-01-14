"use client";
import { motion } from "framer-motion";

import { useEffect, useState } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
const COLORS = ["#FBC02D", "#03A9F4", "#EF4444", "#88C34A"];
const OrderDistributionChart = () => {
  const [orderData, setOrderData] = useState([]);
//   const [isSmallOrMediumScreen, setIsSmallOrMediumScreen] = useState(false);
  useEffect(() => {
    fetch("data/data.json")
      .then((res) => res.json())
      .then((data) => setOrderData(data.orderStatus));
  }, []);

//   useEffect(() => {
//     const updateScreenSize = () => {
//       setIsSmallOrMediumScreen(window.innerWidth <= 768);
//     };
//     updateScreenSize();
//     window.addEventListener("resize", updateScreenSize);
//     return () => window.removeEventListener("resize", updateScreenSize);
//   }, []);
//   const outerRadius = isSmallOrMediumScreen ? 60 : 80;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-[#1e1e1e] backdrop-blur-md shadow-lg rounded-xl p-4 md:p-6 border border-[#1f1f1f] mx-2 md:mx-0 "
    >
      <h2 className="text-base md:text-lg font-medium mb-4 text-gray-100 text-center md:text-left ">
        Order Distribution
      </h2>
      <div className=" w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={orderData}
              cx="50%"
              cy="50%"
              labelLine={{stroke:"#9ca3af"}}
              outerRadius={70}
              dataKey="value"
              label={({ name, percent }) =>
                `${name} ${
                  percent !== undefined ? (percent * 100).toFixed(0) : "0"
                }% `
              }
            >
              {orderData.map((entry, i) => (
                <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} /> 
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(31,41,55,0.8)",
                borderBlock: "#4b5563",
                borderRadius: "8px",
                padding: "8px",
                fontSize: "12px",
              }}
              itemStyle={{ color: "#e5e7eb" }}
              cursor={{fill:"rgba(255,255,255,0.1)"}}
            />
            <Legend
              iconType="circle"
              layout="horizontal"
              align="center"
              wrapperStyle={{
                fontSize: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default OrderDistributionChart;
