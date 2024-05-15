export const nonProtectedPages = ["/login", "/error", "/500", "/404", "/400"];

export const isUserLoggedIn = () => {
  if (typeof window !== "undefined" && window.sessionStorage) {
    let adminDetails = sessionStorage.getItem("smart_race_admin_details");
    if (typeof adminDetails === "string") {
      adminDetails = JSON.parse(adminDetails);
    }
    if (adminDetails) {
      return true;
    }
  }
  return false;
};

export const validateUserToken = async () => {
  //TODO : Get an api for token validation check
  if (typeof window !== "undefined" && window.sessionStorage) {
    let adminAccessToken = sessionStorage.getItem(
      "smart_race_admin_access_token"
    );

    if (adminAccessToken) {
      return true;
    }
  }
  return false;
};

export const isNonProtectedPage = (route: any) =>
  nonProtectedPages.includes(route);
