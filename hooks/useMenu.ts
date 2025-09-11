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
          MenuURL: any;
          Modules: any;
        }
      ) => {
        // extract the key from the nested object
        const key = obj.Modules;

        // check if the menu url is not null
        if (obj.MenuURL) {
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

    // log the grouped data
    let i = 1;
    _.forEach(groupedData, (value, index) => {
      if (value?.length == 1) {
        if (value[0].View) {
          actualMenuData.push({
            // key: i.toString(),
            label:
              router.locale === "ar" ? value[0].MenuTextA : value[0].MenuTextE,
            key: "/" + value[0].MenuURL,
            icon:
              value[0].Category === "Dashboard"
                ? React.createElement(Icon.Element)
                : value[0].Category === "Audit Trial Reports"
                ? React.createElement(Icon.Note)
                : value[0].Category === "Registration Reports"
                ? React.createElement(Icon.ClipboardText)
                : value[0].Category === "Operations Report"
                ? React.createElement(Icon.Note)
                : null,
          });
          i++;
        }
      } else {
        if (value[0].Category === "Services") {
          if (value[0].View) {
            // Add a new menu in the position of "Services"
            actualMenuData.push({
              key: "/SupportServices",
              label:
                router.locale === "ar"
                  ? value[0].MenuTextA
                  : value[0].MenuTextE,
              icon: React.createElement(Icon.ClipboardText),
              subComponents: value,
            });
            i++;
          }
        } else if (value[0].Category !== "Services") {
          if (value[0].View) {
            actualMenuData.push({
              key: "sub-" + i.toString(),
              label:
                router.locale === "ar"
                  ? value[0].ModulesNameA
                  : value[0].ModulesNameE,
              icon:
                value[0].Category === "Administrator"
                  ? React.createElement(Icon.Building)
                  : value[0].Category === "Camel Management"
                  ? React.createElement(Icon.SignPost)
                  : value[0].Category === "Participants Management"
                  ? React.createElement(Icon.TagUser)
                  : value[0].Category === "Races and Registration"
                  ? React.createElement(Icon.Flag)
                  : value[0].Category === "Result Management"
                  ? React.createElement(Icon.ClipboardText)
                  : value[0].Modules === 1017
                  ? React.createElement(Icon.ClipboardText)
                  : value[0].Category === "Media"
                  ? React.createElement(Icon.Gallery)
                  : React.createElement(Icon.ClipboardText),
              children: _.map(value, (item, index) => ({
                // key: (i + index).toString(),
                label: router.locale === "ar" ? item.MenuTextA : item.MenuTextE,
                key: "/" + item.MenuURL,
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
