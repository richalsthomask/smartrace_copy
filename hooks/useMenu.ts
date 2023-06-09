import _ from "lodash";
import React from "react";
import { useRouter } from "next/router";
import Icons from "../components/Icons";

const useMenu = () => {
  const router = useRouter();
  const Icon = Icons;

  console.log("Icons", Icon);
  let roles: any | null = null;
  let actualMenuData: any = [];

  if (typeof window !== "undefined") {
    let userRoles = sessionStorage.getItem("smart_race_admin_roles");
    if (typeof userRoles === "string") {
      roles = JSON.parse(userRoles);
    }
  }

  if (roles) {
    const groupedData = roles.reduce(
      (
        result: { [x: string]: any[] },
        obj: {
          Role: {
            MenuURL: any;
            RoleCategory: any;
          };
        }
      ) => {
        // extract the key from the nested object
        const key = obj.Role.RoleCategory;

        // check if the menu url is not null
        if (obj.Role.MenuURL) {
          // check if the key already exists in the result
          console.log("obj", obj);
          if (result[key]) {
            // push the current object to the existing key's array
            result[key].push(obj);
          } else {
            // create a new key in the result and assign an array with the current object
            result[key] = [obj];
          }
        }
        return result;
      },
      {}
    );

    // log the grouped data
    console.log(groupedData);

    let i = 1;
    _.forEach(groupedData, (value, index) => {
      console.log("value", value, "\nindex", index);
      if (value?.length == 1) {
        actualMenuData.push({
          // key: i.toString(),
          label: value[0].Role.MenuTextE,
          key: "/" + value[0].Role.MenuURL,
          icon:
            value[0].Role.RoleCategory === "Dashboard"
              ? React.createElement(Icon.Element)
              : value[0].Role.RoleCategory === "Audit Trial Reports"
              ? React.createElement(Icon.Note)
              : value[0].Role.RoleCategory === "Registration Reports"
              ? React.createElement(Icon.ClipboardText)
              : value[0].Role.RoleCategory === "Operations Report"
              ? React.createElement(Icon.Note)
              : null,
        });
        i++;
      } else {
        actualMenuData.push({
          key: "sub-" + i.toString(),
          label: value[0].Role.MenuTextE,
          icon:
            value[0].Role.RoleCategory === "Administrator"
              ? React.createElement(Icon.Building)
              : value[0].Role.RoleCategory === "Camel Management"
              ? React.createElement(Icon.SignPost)
              : value[0].Role.RoleCategory === "Participants Management"
              ? React.createElement(Icon.TagUser)
              : value[0].Role.RoleCategory === "Races and Registration"
              ? React.createElement(Icon.Flag)
              : value[0].Role.RoleCategory === "Result Management"
              ? React.createElement(Icon.ClipboardText)
              : value[0].Role.RoleCategory === "Media"
              ? React.createElement(Icon.Gallery)
              : value[0].Role.RoleCategory === "Services"
              ? React.createElement(Icon.Note)
              : null,
          children: _.map(value, (item, index) => ({
            // key: (i + index).toString(),
            label: item.Role.MenuTextE,
            key: "/" + item.Role.MenuURL,
          })),
        });
        i += value.length;
      }
    });
  }

  console.log("actualMenuData", actualMenuData);
  return { menus: actualMenuData };
};

export default useMenu;
