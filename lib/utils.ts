import * as _ from "lodash";
import useMenu from "../hooks/useMenu";
import { useRouter } from "next/router";

//remove the zero after decimal points
export const removeZeroAfterDecimal = (value: string) => {
  try {
    let floatValue = parseFloat(value).toFixed(2);
    const decimal = parseInt(_.split(floatValue, ".")[1]);
    if (decimal == 0) return _.split(floatValue, ".")[0];
    return floatValue;
  } catch (_) {
    return value;
  }
};

// Find the parent key of the selected menu item (if it has a parent)
export const getParentKey = (key: any) => {
  const { menus } = useMenu();
  let parentKey = "";
  menus.forEach((item: { children: any[]; key: string }) => {
    if (item.children) {
      const childKeys = item.children.map((child) => child.key);
      if (childKeys.includes(key)) {
        parentKey = item.key;
      }
    }
  });
  return parentKey;
};

// Generate the array of open keys for the submenu
export const getOpenKeys = (key: any) => {
  const parentKey = getParentKey(key);
  if (parentKey) {
    return [parentKey];
  }
  return [];
};

export const replaceSemicolonAndRemoveLastComma = (inputString: string) => {
  // Replace all semicolons with commas
  let stringWithCommas = inputString.replace(/;/g, ",");

  // Remove the last comma or semicolon (if any)
  stringWithCommas = stringWithCommas.replace(/,\s*$/, "");

  return stringWithCommas;
};

export const proofingType = (typeValue: number, t: any) => {
  const proofingTypeStrings: any = {
    1: t("common:proofing_type_string_SelfTraining"),
    2: t("common:proofing_type_string_FirstParticipation"),
    3: t("common:proofing_type_string_BairaqAlNamusGeneral"),
    4: t("common:proofing_type_string_BairaqAlNamusSelfTrain"),
  };
  var value = proofingTypeStrings[typeValue];
  return value;
};
