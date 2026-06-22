import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const SalesChart = ({ dailySales = [] }) => {
  // ✅ Extract labels (dates) and values (sales)
  const labels = dailySales.map((item) =>
    new Date(item._id).toLocaleDateString("en-GB", {
      month: "short",
      day: "numeric",
    })
  );

  const salesData = dailySales.map((item) => item.sales);
  const orderData = dailySales.map((item) => item.orders || 0);

  const options = {
    responsive: true,
    maintainAspectRatio: false, // ⭐ IMPORTANT for bigger chart

    interaction: {
      mode: "index",
      intersect: false,
    },

    plugins: {
      title: {
        display: true,
        text: "Sales & Orders Analytics",
      },
      legend: {
        position: "top",
      },
    },

    scales: {
      y: {
        type: "linear",
        display: true,
        position: "left",
        title: {
          display: true,
          text: "Sales ($)",
        },
      },
      y1: {
        type: "linear",
        display: true,
        position: "right",
        grid: {
          drawOnChartArea: false,
        },
        title: {
          display: true,
          text: "Orders",
        },
      },
    },
  };

  const data = {
    labels,
    datasets: [
      {
        label: "Sales",
        data: salesData,
        borderColor: "#198754",
        backgroundColor: "rgba(25, 135, 84, 0.3)",
        tension: 0.4,
        yAxisID: "y",
      },
      {
        label: "Orders",
        data: orderData,
        borderColor: "#dc3545",
        backgroundColor: "rgba(220, 53, 69, 0.3)",
        tension: 0.4,
        yAxisID: "y1",
      },
    ],
  };

  return (
    <div
      className="card p-3 mt-4 shadow-sm"
      style={{
        height: "500px", // ⭐ increased height
      }}
    >
      <Line options={options} data={data} />
    </div>
  );
};

export default SalesChart;