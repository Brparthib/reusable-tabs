import { createBrowserRouter } from "react-router";
import ReusableTabA from "../components/ReusableTabA";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: ReusableTabA,
  },
]);
