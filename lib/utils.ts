import * as _ from "lodash";
import useMenu from "../hooks/useMenu";
import { useRouter } from "next/router";
import moment from "moment";
import dayjs from "dayjs";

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

export const generateTimeArray = (
  startTime: string,
  endTime: string,
  intervalMinutes: number
) => {
  const start = moment(startTime, "HH:mm");
  const end = moment(endTime, "HH:mm");
  const timeArray = [];

  while (start <= end) {
    timeArray.push(start.format("HH:mm"));
    start.add(intervalMinutes, "minutes");
  }

  return timeArray;
};

export const weekDays = (t: any) => [
  {
    value: "Sunday",
    name: t("common:week_days_label_sunday"),
  },
  {
    value: "Monday",
    name: t("common:week_days_label_monday"),
  },
  {
    value: "Tuesday",
    name: t("common:week_days_label_tuesday"),
  },
  {
    value: "Wednesday",
    name: t("common:week_days_label_wednesday"),
  },
  {
    value: "Thursday",
    name: t("common:week_days_label_thursday"),
  },
  {
    value: "Friday",
    name: t("common:week_days_label_friday"),
  },
  {
    value: "Saturday",
    name: t("common:week_days_label_saturday"),
  },
];

export const formatDateWithDayJs = (date: string) => {
  // Use a regular expression to extract day, month, and year
  const match = date.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  let formattedDateString = null;
  if (match) {
    const [, day, month, year] = match;

    // Create a new date using dayjs with the extracted components
    const formattedDate = dayjs(`${year}-${month}-${day}`);

    // Format the date as needed
    formattedDateString = formattedDate.format("YYYY/MM/DD"); // Change the output format as desired

    console.log(formattedDateString);
    return formattedDateString;
  } else {
    console.error("Invalid date format");
    return null;
  }
};
