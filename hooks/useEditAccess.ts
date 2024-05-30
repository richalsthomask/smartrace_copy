import _ from "lodash";

const useEditAccess = (page_url: any) => {
  let roles: any | null = null;
  if (typeof window !== "undefined") {
    let userRoles = sessionStorage.getItem("smart_race_admin_roles");
    if (typeof userRoles === "string") {
      roles = JSON.parse(userRoles);
    }
  }
  const result = _.find(
    roles,
    (item) => _.get(item, "Role.MenuURL") === page_url
  );
  return result?.Edit;
};

export default useEditAccess;
