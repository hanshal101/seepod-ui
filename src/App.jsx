import React, { useState, useEffect, useMemo } from "react";
import "./App.css";
import NetworkTable from "./components/NetworkTable";
import FilterPanel from "./components/FilterPanel";
import StatsCards from "./components/StatsCards";
import Sidebar from "./components/Sidebar";
import ServiceMap from "./components/ServiceMap";

const MAX_DATA_SIZE = 1000;

function App() {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filters, setFilters] = useState({});
  const [view, setView] = useState("table"); // 'table', 'ip-service-map', 'pod-service-map'

  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8081");

    ws.onopen = () => {
      console.log("connected");
    };

    ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        setData((prevData) => [
          message,
          ...prevData.slice(0, MAX_DATA_SIZE - 1),
        ]);
      } catch (error) {
        console.error("Error parsing JSON:", error);
      }
    };

    ws.onclose = () => {
      console.log("disconnected");
    };

    return () => {
      ws.close();
    };
  }, []);

  const uniqueValues = useMemo(() => {
    const unique = {
      src_ip: new Set(),
      dst_ip: new Set(),
      src_port: new Set(),
      dst_port: new Set(),
      protocol: new Set(),
      direction: new Set(),
    };
    data.forEach((item) => {
      for (const key in unique) {
        if (item[key]) {
          unique[key].add(item[key]);
        }
      }
    });
    for (const key in unique) {
      unique[key] = ["", ...Array.from(unique[key])];
    }
    return unique;
  }, [data]);

  useEffect(() => {
    let filtered = data;
    for (const key in filters) {
      if (filters[key]) {
        if (key === "startTime" || key === "endTime") {
          const filterTime = new Date(filters[key]).getTime();
          if (key === "startTime") {
            filtered = filtered.filter(
              (item) =>
                new Date(item.timestamp.secs_since_epoch * 1000).getTime() >=
                filterTime,
            );
          } else {
            filtered = filtered.filter(
              (item) =>
                new Date(item.timestamp.secs_since_epoch * 1000).getTime() <=
                filterTime,
            );
          }
        } else {
          filtered = filtered.filter(
            (item) => String(item[key]) === filters[key],
          );
        }
      }
    }
    setFilteredData(filtered);
  }, [data, filters]);

  return (
    <div className="app">
      <Sidebar setView={setView} />
      <div className="main-content">
        <header className="app-header">
          <h1>Seepod UI</h1>
        </header>
        {view === "table" && (
          <>
            <StatsCards data={filteredData} />
            <FilterPanel setFilters={setFilters} uniqueValues={uniqueValues} />
            <NetworkTable data={filteredData} />
          </>
        )}
        {view === "ip-service-map" && (
          <ServiceMap data={filteredData} mapType="ip" />
        )}
        {view === "pod-service-map" && (
          <ServiceMap data={filteredData} mapType="pod" />
        )}
      </div>
    </div>
  );
}

export default App;
