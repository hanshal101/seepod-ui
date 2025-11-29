import React, { useState } from "react";

const ITEMS_PER_PAGE = 10;

const NetworkTable = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = data.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="network-table-container">
      <table className="network-table">
        <thead>
          <tr>
            <th>CGROUP ID</th>
            <th>SRC POD</th>
            <th>DST POD</th>
            <th>SRC NAMESPACE</th>
            <th>DST NAMESPACE</th>
            <th>SRC IP</th>
            <th>DST IP</th>
            <th>SRC PORT</th>
            <th>DST PORT</th>
            <th>PROTOCOL</th>
            <th>BYTES</th>
            <th>TIMESTAMP</th>
            <th>DIRECTION</th>
            <th>IS EXTERNAL</th>
            <th>POD NAME</th>
            <th>POD NAMESPACE</th>
          </tr>
        </thead>
        <tbody>
          {currentData.map((item, index) => (
            <tr key={index}>
              <td>{item.cgroup_id}</td>
              <td>{item.src_pod}</td>
              <td>{item.dst_pod}</td>
              <td>{item.src_namespace}</td>
              <td>{item.dst_namespace}</td>
              <td>{item.src_ip}</td>
              <td>{item.dst_ip}</td>
              <td>{item.src_port}</td>
              <td>{item.dst_port}</td>
              <td>{item.protocol}</td>
              <td>{item.bytes}</td>
              <td>
                {new Date(
                  item.timestamp.secs_since_epoch * 1000,
                ).toLocaleString()}
              </td>
              <td>{item.direction}</td>
              <td>{item.is_external ? "Yes" : "No"}</td>
              <td>{item.pod_name}</td>
              <td>{item.pod_namespace}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            disabled={currentPage === page}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NetworkTable;
