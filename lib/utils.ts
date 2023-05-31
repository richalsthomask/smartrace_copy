import * as _ from "lodash";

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
