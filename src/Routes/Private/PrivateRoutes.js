import React from "react";
import { Route } from "react-router-dom";

import ProtectedRoute from "../../Auth/ProtectedRoute";
import PremiumDashboard from "../../Pages/Premium/PremiumDashboard";
import ISPInformationPage from "../../components/Services/NetworkTools/ISPINFORMATION/ISPINFORMATION";
import NetworkToolsPage from "../../components/Services/Services";
import SpeedTestPage from "../../components/Services/SpeedTest/SpeedTest";
import BDIXSpeedTestPage from "../../components/Services/SpeedTest/WithBackendServer";
import SNMPPage from "../../Premium-Component/SNMPServer/SNMPServer";
import CactiPage from "../../Premium-Component/CactiInstallation/CactiInstallation";
import WindowsSetup from "../../Premium-Component/WindowsSetup/WindowsSetup";
import PcInfo from "../../Premium-Component/pcInfo/pcInfo";

import NetBoxIPManagement from "../../Premium-Component/netboxipManagement/netboxip-management";
import SkillMapPage from "../../components/Skill/SkillRoadmap/SkillRoadmap";
import ProfilePage from "../../Pages/Profile/Profile";
import AdminRegistrationRequestsPage from "../../Pages/AdminRegistrationRequests/AdminRegistrationRequests";
import AdminCurrentUsersPage from "../../Pages/AdminCurrentUsers/AdminCurrentUsers";

const ProtectedPage = ({ children }) => (
  <ProtectedRoute>{children}</ProtectedRoute>
);

const PrivateRoutes = () => (
  <>
    <Route
      path="/admin/registration-requests"
      element={
        <ProtectedPage>
          <AdminRegistrationRequestsPage />
        </ProtectedPage>
      }
    />
    <Route
      path="/admin/current-users"
      element={
        <ProtectedPage>
          <AdminCurrentUsersPage />
        </ProtectedPage>
      }
    />
    <Route
      path="/profile"
      element={
        <ProtectedPage>
          <ProfilePage />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium"
      element={
        <ProtectedPage>
          <PremiumDashboard />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/isp-information"
      element={
        <ProtectedPage>
          <ISPInformationPage />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/network-tools"
      element={
        <ProtectedPage>
          <NetworkToolsPage />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/speed-test"
      element={
        <ProtectedPage>
          <SpeedTestPage />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/bdix-speed-test"
      element={
        <ProtectedPage>
          <BDIXSpeedTestPage />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/snmp"
      element={
        <ProtectedPage>
          <SNMPPage />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/cacti"
      element={
        <ProtectedPage>
          <CactiPage />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/netbox-ipam"
      element={
        <ProtectedPage>
          <NetBoxIPManagement />
        </ProtectedPage>
      }
    />

    <Route
      path="/premium/windowssetup"
      element={
        <ProtectedPage>
          <WindowsSetup />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/pcinfo"
      element={
        <ProtectedPage>
          <PcInfo />
        </ProtectedPage>
      }
    />
    <Route
      path="/premium/skill-map"
      element={
        <ProtectedPage>
          <SkillMapPage />
        </ProtectedPage>
      }
    />
  </>
);

export default PrivateRoutes;
