const useLoggedInUserDetails = () => {
  let menuLayout: string | null = "";
  let adminDetails: string | null = "";

  if (typeof window !== "undefined") {
    menuLayout = window.localStorage.getItem("smart_race_web_menu_layout");
    adminDetails = window.sessionStorage.getItem("smart_race_admin_details");
  }

  if (typeof adminDetails === "string") {
    adminDetails = JSON.parse(adminDetails);
  }

  return {
    menuLayout: menuLayout,
    adminDetails: adminDetails,
  };
};

export default useLoggedInUserDetails;
