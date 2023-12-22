import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";

const SessionTimeout = ({
  children,
  timeoutInMinutes,
  redirectPath,
}: {
  children: any;
  timeoutInMinutes: any;
  redirectPath: any;
}) => {
  const [sessionExpired, setSessionExpired] = useState(false);
  const router = useRouter();
  let timeoutId: string | number | NodeJS.Timeout | undefined;

  const resetTimeout = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    timeoutId = setTimeout(() => {
      setSessionExpired(true);
      // Add logic to clear session-related variables
      sessionStorage.removeItem("smart_race_admin_access_token");
      sessionStorage.removeItem("smart_race_admin_roles");
      sessionStorage.removeItem("smart_race_admin_details");
    }, timeoutInMinutes * 60 * 1000);
  };

  const handleUserActivity = () => {
    resetTimeout();
  };

  useEffect(() => {
    resetTimeout();

    // Attach event listener for user activity
    window.addEventListener("mousemove", handleUserActivity);
    window.addEventListener("keydown", handleUserActivity);

    return () => {
      // Cleanup: Remove event listener on unmount
      window.removeEventListener("mousemove", handleUserActivity);
      window.removeEventListener("keydown", handleUserActivity);
    };
  }, [timeoutInMinutes]);

  useEffect(() => {
    if (sessionExpired) {
      // Redirect to the login page or any specified path
      // router.push(redirectPath || "/login");
      window.location = redirectPath;
    }
  }, [sessionExpired, router, redirectPath]);

  return <>{children}</>;
};

export default SessionTimeout;
