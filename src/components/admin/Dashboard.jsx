import React, { useState } from "react";
import SalesChart from "../charts/SalesChart";

const Dashboard = () => {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [sales, setSales] = useState(0);
  const [orders, setOrders] = useState(0);
  const [dailySales, setDailySales] = useState([]);

  const handleFetch = async (e) => {
    e.preventDefault();

    console.log("Fetch button clicked");

    try {
      const res = await fetch(
        `http://localhost:4000/api/v1/order/sales?startDate=${startDate}&endDate=${endDate}`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await res.json();

      console.log("API RESPONSE:", data);

      if (res.ok && data.success) {
        console.log("Updating state...");
        console.log("Sales:", data.totalSales);
        console.log("Orders:", data.totalOrders);

        setSales(data.totalSales);
        setOrders(data.totalOrders);

        // ⭐ STORE DAILY SALES
        setDailySales(data.dailySales || []);

        // ⭐ LOG DAILY SALES (sir-style)
        console.log("DAILY SALES:");
        data.dailySales?.forEach((item) => {
          console.log("Date:", item._id, "Sales:", item.sales);
        });

      } else {
        console.log("No data found:", data.message);
      }
    } catch (error) {
      console.log("Error fetching dashboard data:", error);
    }
  };

  return (
    <div className="container-fluid px-4">
      {/* Heading */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Admin Dashboard</h2>
      </div>

      {/* Date Filters */}
      <form
        className="d-flex align-items-end flex-wrap gap-3 mb-4"
        onSubmit={handleFetch}
      >
        <div>
          <label className="form-label d-block">Start Date</label>
          <input
            type="date"
            className="form-control"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="form-label d-block">End Date</label>
          <input
            type="date"
            className="form-control"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>

        <div>
          <button type="submit" className="btn fetch-btn px-5">
            Fetch
          </button>
        </div>
      </form>

      {/* Cards */}
      <div className="row my-5">
        <div className="col-xl-6 col-md-6 col-sm-12 mb-3">
          <div className="card text-white bg-success h-100">
            <div className="card-body text-center">
              <h5>Sales</h5>
              <b>${Number(sales).toFixed(2)}</b>
            </div>
          </div>
        </div>

        <div className="col-xl-6 col-md-6 col-sm-12 mb-3">
          <div className="card text-white bg-danger h-100">
            <div className="card-body text-center">
              <h5>Orders</h5>
              <b>{orders}</b>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <SalesChart
        sales={sales}
        orders={orders}
        dailySales={dailySales}
      />
    </div>
  );
};

export default Dashboard;