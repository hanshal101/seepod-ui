# seepod-ui

`seepod-ui` is a React-based web application built with Vite that visualizes network traffic data in real-time. The application connects to a WebSocket server to receive network flow data and provides multiple views to analyze the traffic, including a table view and interactive service maps.

## Features

- **Real-time Network Data Visualization**: Connects to a WebSocket server to receive live network traffic data
- **Multiple Views**:
  - Table view showing detailed network flow information
  - IP-based Service Map for visualizing network connections by IP addresses
  - Pod-based Service Map for visualizing connections by Kubernetes pod names
- **Interactive Service Maps**: Click and drag nodes to reposition them, with dynamic sizing to accommodate different text lengths
- **Filtering Capabilities**: Filter data by various fields including IP, port, protocol, and timestamps
- **Statistics Cards**: Overview of network traffic metrics
- **Responsive Design**: Clean and modern UI built with React

## Technology Stack

- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Styling**: CSS Modules
- **WebSocket**: Real-time data streaming
- **Icons**: Lucide React

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone https://github.com/hanshal101/seepod-ui.git
cd seepod-ui
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

1. Make sure you have a WebSocket server running at `ws://127.0.0.1:8080` that provides network flow data in the expected format.

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal)

## Data Format

The application expects network flow data in the following JSON format from the WebSocket connection:

```json
{
  "cgroup_id": "cgroup identifier",
  "src_pod": "source pod name (optional)",
  "dst_pod": "destination pod name (optional)",
  "src_namespace": "source namespace",
  "dst_namespace": "destination namespace",
  "src_ip": "source IP address",
  "dst_ip": "destination IP address",
  "src_port": "source port",
  "dst_port": "destination port",
  "protocol": "protocol (e.g., TCP, UDP)",
  "bytes": "data size in bytes",
  "timestamp": {
    "secs_since_epoch": "unix timestamp in seconds"
  },
  "direction": "traffic direction",
  "is_external": "boolean indicating if destination is external",
  "pod_name": "pod name",
  "pod_namespace": "pod namespace"
}
```

## Views

### Table View
Displays detailed information about network flows in a tabular format with pagination. Columns include:
- CGROUP ID
- Source and Destination Pod Names
- Source and Destination IPs and Ports
- Protocol
- Bytes transferred
- Timestamp
- Direction
- Whether the traffic is external

### IP Service Map
Visualizes network connections using IP addresses as node labels. Shows directional connections between IP addresses with packet count indicators.

### Pod Service Map
Visualizes network connections using Kubernetes pod names as node labels (with fallback to IP addresses if pod names are not available). This view helps in understanding service-to-service communication in Kubernetes environments.

## Filtering

The filter panel allows you to filter the displayed data by:
- Source IP
- Destination IP
- Source Port
- Destination Port
- Protocol
- Direction
- Start and End Time

## Configuration

The WebSocket connection is hardcoded to connect to `ws://127.0.0.1:8080`. To connect to a different endpoint, modify the WebSocket URL in `src/App.jsx`.

## Development

### Project Structure

```
src/
├── components/
│   ├── FilterPanel.jsx       # Filter controls
│   ├── NetworkTable.jsx      # Table view
│   ├── ServiceMap.jsx        # Interactive service maps
│   ├── Sidebar.jsx           # Navigation sidebar
│   └── StatsCards.jsx        # Statistics dashboard
├── App.jsx                   # Main application component
├── main.jsx                  # Entry point
├── App.css                   # Global styles
└── index.css                 # Base styles
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## AI-Generated Code

This entire codebase was generated using AI assistance. The original author (hanshal101) utilized AI tools to create the frontend components and functionality, as they have limited experience with frontend development. The code represents a collaborative effort between human requirements and AI implementation capabilities.

## Contributing

Issues and pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[Specify your license here - e.g., MIT, Apache 2.0, etc.]

## Author

- Hanshal Shah (hanshal101)
- AI Assistant (for code generation and implementation)

## Acknowledgments

- React for the component-based architecture
- Vite for the fast development environment
- WebSocket API for real-time data streaming
- Lucide React for icons