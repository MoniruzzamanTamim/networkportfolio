import React from "react";
import { Route } from "react-router-dom";

import Home from "../../Pages/Home/Home";
import Login from "../../Pages/Login/Login";
import RegistrationRequest from "../../Pages/RegistrationRequest/RegistrationRequest";

const PublicRoutes = () => (
  <>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<RegistrationRequest />} />
  </>
);

export default PublicRoutes;
