// import { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <>
      <AdminLayout>
        <Outlet />
      </AdminLayout>
    </>
  );
}

export default App;
