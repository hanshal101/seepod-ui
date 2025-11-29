import React from "react";

const StatsCards = ({ data }) => {
  const totalPackets = data.length;
  const totalBytes = data.reduce((acc, item) => acc + item.bytes, 0);
  const ingressPackets = data.filter(
    (item) => item.direction === "INGRESS",
  ).length;
  const egressPackets = data.filter(
    (item) => item.direction === "EGRESS",
  ).length;

  return (
    <div className="stats-cards">
      <div className="stat-card">
        <h3>Total Packets</h3>
        <p>{totalPackets}</p>
      </div>
      <div className="stat-card">
        <h3>Total Bytes</h3>
        <p>{totalBytes}</p>
      </div>
      <div className="stat-card">
        <h3>Ingress Packets</h3>
        <p>{ingressPackets}</p>
      </div>
      <div className="stat-card">
        <h3>Egress Packets</h3>
        <p>{egressPackets}</p>
      </div>
    </div>
  );
};

export default StatsCards;
