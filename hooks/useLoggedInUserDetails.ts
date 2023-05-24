const useLoggedInUserDetails = () => {
  let menuLayout: string | null = "";
  if (typeof window !== "undefined") {
    menuLayout = window.localStorage.getItem("smart_race_web_menu_layout");
  }
  return {
    menuLayout: menuLayout,
  };
};

export default useLoggedInUserDetails;
