import { createContext, useContext } from "react";

// kept out of the provider file so that one only exports a component, fast refresh
// stops working on files that export other stuff alongside it
export const SocketContext = createContext(null);

export const useSocket = () => useContext(SocketContext);
