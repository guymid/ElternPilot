"use client";
import { createContext, useContext } from "react";

/** True while admin mode is on: components then show technical AI details (retrieval scores, costs, models). */
export const AdminContext = createContext(false);
export const useAdmin = () => useContext(AdminContext);
