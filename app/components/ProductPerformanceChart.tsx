"use client";
import { motion } from "framer-motion";

import { useEffect, useState } from "react";
import {
    Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
const COLORS = ["#FF6B6B", "#4D96FF", "#FFD166", "#06D6A0", "#A29BFE"];
const ProductPerformanceChart = () => {
  const [productData, setProductData] = useState([]);
  useEffect(() => {
    fetch("data/data.json")
      .then((res) => res.json())
      .then((data) => setProductData(data.productPerformance));
  }, []);


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-[#1e1e1e] backdrop-blur-md shadow-lg rounded-xl p-4 md:p-6 border border-[#1f1f1f] mx-2 md:mx-0 "
    >
      <h2 className="text-base md:text-lg font-medium mb-4 text-gray-100 text-center md:text-left ">
        Product Performance
      </h2>
      <div className=" w-full h-64 md:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={productData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="name"
              stroke="#9ca3af"
              tick={{ fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis width={40} stroke="#9ca3af" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(31,41,55,0.8)",
                borderColor: "#4b5563",
                fontSize: "12px",
              }}
              itemStyle={{ color: "#e5e7eb" }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="Retention" fill="#ff7043 " radius={[4,4,0,0]} barSize={20} />
            <Bar dataKey="Revenue" fill="#29b6f6 " radius={[4,4,0,0]} barSize={20} />
            <Bar dataKey="Profit" fill="#66bb6a " radius={[4,4,0,0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ProductPerformanceChart;
