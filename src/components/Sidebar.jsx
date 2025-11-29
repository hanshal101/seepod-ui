
import React from 'react';

const Sidebar = ({ setView }) => {
  return (
    <div className="sidebar">
      <h2>Views</h2>
      <ul>
        <li onClick={() => setView('table')}>Table</li>
        <li onClick={() => setView('ip-service-map')}>IP Service Map</li>
        <li onClick={() => setView('pod-service-map')}>Pod Service Map</li>
      </ul>
    </div>
  );
};

export default Sidebar;
