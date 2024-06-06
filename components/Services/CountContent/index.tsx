import React from "react";
import { BoxItem, CountContentContainer, Label, Value } from "./style";
import _ from "lodash";
import { useDispatch } from "react-redux";
import { getTarsisList } from "../../../store/slices/tarsisAppointmentSlice";
import { getProofingList } from "../../../store/slices/proofingRequestSlice";
import { getTransferRequestList } from "../../../store/slices/transferRequestSlice";
import { getRegistrationRenewalList } from "../../../store/slices/registrationRenewalSlice";
import { useRouter } from "next/router";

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
  const { locale } = useRouter();

  return (
    <CountContentContainer noPadding={false}>
      {_.map(items, (item) => (
        <BoxItem
          active={selectedCountItem === item.statusId}
          onClick={() => {
            setSelectedCountItem(item.statusId);
            if (countType === "tarsis") {
              dispatch(
                getTarsisList({
                  beginIndex: 0,
                  endIndex: 9,
                  status: item.statusId,
                }) as any
              );
            } else if (countType === "proofing") {
              dispatch(
                getProofingList({
                  beginIndex: 0,
                  endIndex: 9,
                  type: item.statusId,
                }) as any
              );
            } else if (countType === "transfer") {
              dispatch(
                getTransferRequestList({
                  beginIndex: 0,
                  endIndex: 9,
                  status: item.statusId,
                }) as any
              );
            } else if (countType === "renewal") {
              dispatch(
                getRegistrationRenewalList({
                  beginIndex: 0,
                  endIndex: 9,
                  status: item.statusId,
                }) as any
              );
            }
          }}>
          <Value>{item?.dataCount}</Value>
          <Label>
            {locale === "ar" ? item?.statusNameA : item?.statusNameE}
          </Label>
        </BoxItem>
      ))}
    </CountContentContainer>
  );
}

export default CountContent;
