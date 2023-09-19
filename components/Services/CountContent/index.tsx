import React from "react";
import { BoxItem, CountContentContainer, Label, Value } from "./style";
import _ from "lodash";
import { useDispatch } from "react-redux";
import { getTarsisList } from "../../../store/slices/tarsisAppointmentSlice";
import { getProofingList } from "../../../store/slices/proofingRequestSlice";
import { count } from "console";
import { getTransferRequestList } from "../../../store/slices/transferRequestSlice";
import { getRegistrationRenewalList } from "../../../store/slices/registrationRenewalSlice";

function CountContent({
  items,
  selectedCountItem,
  setSelectedCountItem,
  countType,
}: {
  items: [] | any;
  selectedCountItem: any;
  setSelectedCountItem: any;
  countType: string;
}) {
  const dispatch = useDispatch();
  return (
    <CountContentContainer>
      {_.map(items, (item) => (
        <BoxItem
          active={selectedCountItem === item.value}
          onClick={() => {
            setSelectedCountItem(item.value);
            if (countType === "tarsis") {
              dispatch(
                getTarsisList({
                  beginIndex: 0,
                  endIndex: 9,
                  status: item.value,
                }) as any
              );
            } else if (countType === "proofing") {
              dispatch(
                getProofingList({
                  beginIndex: 0,
                  endIndex: 9,
                  type: item.value,
                }) as any
              );
            } else if (countType === "transfer") {
              dispatch(
                getTransferRequestList({
                  beginIndex: 0,
                  endIndex: 9,
                  status: item.value,
                }) as any
              );
            } else if (countType === "renewal") {
              dispatch(
                getRegistrationRenewalList({
                  beginIndex: 0,
                  endIndex: 9,
                  status: item.value,
                }) as any
              );
            }
          }}
        >
          <Value>{item?.count}</Value>
          <Label>{item?.label}</Label>
        </BoxItem>
      ))}
    </CountContentContainer>
  );
}

export default CountContent;
