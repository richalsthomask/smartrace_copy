import _ from "lodash";
import React from "react";
import { useRouter } from "next/router";
import Icons from "../components/Icons";

const useMenu = () => {
  const Icon = Icons;
  const router = useRouter();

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
console.log('aaaaaaaaaaaa',groupedData)
    // log the grouped data
    let i = 1;
    _.forEach(groupedData, (value, index) => {
      if (value?.length == 1) {
        if (value[0].View) {
          actualMenuData.push({
            // key: i.toString(),
            label:
              router.locale === "ar"
                ? value[0].Role.MenuTextA
                : value[0].Role.MenuTextE,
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
        }
      } else {
        if (value[0].Role.RoleCategory === "Services") {
          if (value[0].View) {
            // Add a new menu in the position of "Services"
            actualMenuData.push({
              key: "/SupportServices",
              label:
                router.locale === "ar"
                  ? value[0].Role.MenuTextA
                  : value[0].Role.MenuTextE,
              icon: React.createElement(Icon.ClipboardText),
            });
            i++;
          }
        } else if (value[0].Role.RoleCategory !== "Services") {
          if (value[0].View) {
            actualMenuData.push({
              key: "sub-" + i.toString(),
              label:
                router.locale === "ar"
                  ? value[0].Role.MenuTextA
                  : value[0].Role.MenuTextE,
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
                  : null,
              children: _.map(value, (item, index) => ({
                // key: (i + index).toString(),
                label:
                  router.locale === "ar"
                    ? item.Role.MenuTextA
                    : item.Role.MenuTextE,
                key: "/" + item.Role.MenuURL,
              })),
            });
            i += value.length;
          }
        }
      }
    });
  }

  return { menus: actualMenuData };
};

export default useMenu;
