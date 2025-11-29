import React from "react";

const FilterPanel = ({ setFilters, uniqueValues }) => {
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({ ...prevFilters, [name]: value }));
  };

  return (
    <div className="filter-panel">
      <select name="src_ip" onChange={handleFilterChange}>
        {uniqueValues.src_ip.map((ip) => (
          <option key={ip} value={ip}>
            {ip || "Source IP"}
          </option>
        ))}
      </select>
      <select name="dst_ip" onChange={handleFilterChange}>
        {uniqueValues.dst_ip.map((ip) => (
          <option key={ip} value={ip}>
            {ip || "Destination IP"}
          </option>
        ))}
      </select>
      <select name="src_port" onChange={handleFilterChange}>
        {uniqueValues.src_port.map((port) => (
          <option key={port} value={port}>
            {port || "Source Port"}
          </option>
        ))}
      </select>
      <select name="dst_port" onChange={handleFilterChange}>
        {uniqueValues.dst_port.map((port) => (
          <option key={port} value={port}>
            {port || "Destination Port"}
          </option>
        ))}
      </select>
      <select name="protocol" onChange={handleFilterChange}>
        {uniqueValues.protocol.map((p) => (
          <option key={p} value={p}>
            {p || "Protocol"}
          </option>
        ))}
      </select>
      <select name="direction" onChange={handleFilterChange}>
        {uniqueValues.direction.map((d) => (
          <option key={d} value={d}>
            {d || "Direction"}
          </option>
        ))}
      </select>
      <input
        type="datetime-local"
        name="startTime"
        onChange={handleFilterChange}
      />
      <input
        type="datetime-local"
        name="endTime"
        onChange={handleFilterChange}
      />
    </div>
  );
};

export default FilterPanel;
