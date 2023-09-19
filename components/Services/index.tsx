import { TabTitle } from "../Titles";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Tab from "../../components/CustomTab";
import { useTranslation } from "react-i18next";
import Card from "../../components/CustomCard";
import CardTitle from "../CustomCard/CardTitle";
import ManageTarsisAppointment from "./ManageTarsisAppointment";
import ProofingContent from "./Proofing";
import {
  getTarsisDashBoard,
  getTarsisList,
} from "../../store/slices/tarsisAppointmentSlice";
import {
  getProofingDashBoard,
  getProofingList,
} from "../../store/slices/proofingRequestSlice";
import TransferRequestContent from "./TransferRequest";
import {
  getTransferDashBoard,
  getTransferRequestList,
} from "../../store/slices/transferRequestSlice";
import RegistrationRenewalContent from "./RegistrationRenewal";
import {
  getRegistrationRenewalList,
  getRenewalDashBoard,
} from "../../store/slices/registrationRenewalSlice";

function ServicesTabList() {
  const { t } = useTranslation();
  const router = useRouter();
  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [activeTabKey, setActiveTabKey] = useState<number>(1);

  useEffect(() => {
    setActiveTabKey(1);
  }, []);

  const onChange = (key: number) => {
    setActiveTabKey(key);
    setCurrentPage(1);
  };

  useEffect(() => {
    if (activeTabKey === 1) {
      dispatch(
        getTarsisList({
          beginIndex: 0,
          endIndex: 9,
          status: 1,
        }) as any
      );
      dispatch(getTarsisDashBoard({}) as any);
    } else if (activeTabKey === 2) {
      dispatch(
        getProofingList({
          beginIndex: 0,
          endIndex: 9,
          type: 1,
        }) as any
      );
      dispatch(getProofingDashBoard({}) as any);
    } else if (activeTabKey === 3) {
      dispatch(
        getTransferRequestList({
          beginIndex: 0,
          endIndex: 9,
          status: 1,
        }) as any
      );
      dispatch(getTransferDashBoard({}) as any);
    } else if (activeTabKey === 4) {
      dispatch(
        getRegistrationRenewalList({
          beginIndex: 0,
          endIndex: 9,
          status: 1,
        }) as any
      );
      dispatch(getRenewalDashBoard({}) as any);
    }
  }, [dispatch, activeTabKey]);

  return (
    <Card
      title={
        <CardTitle title={t("common:services_card_title")} subTitle={false} />
      }
    >
      <Tab
        defaultActiveKey="1"
        onChange={onChange}
        items={[
          {
            key: 1,
            label: (
              <TabTitle active={activeTabKey == 1}>
                {t("common:services_card_tab_title_tarsis")}
              </TabTitle>
            ),
            children: (
              <ManageTarsisAppointment
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            ),
          },
          {
            key: 2,
            label: (
              <TabTitle active={activeTabKey == 2}>
                {t("common:services_card_tab_title_proofing")}
              </TabTitle>
            ),
            children: (
              <ProofingContent
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            ),
          },
          {
            key: 3,
            label: (
              <TabTitle active={activeTabKey == 3}>
                {t("common:services_card_tab_title_transfer")}
              </TabTitle>
            ),
            children: (
              <TransferRequestContent
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            ),
          },
          {
            key: 4,
            label: (
              <TabTitle active={activeTabKey == 4}>
                {t("common:services_card_tab_title_renewal")}
              </TabTitle>
            ),
            children: (
              <RegistrationRenewalContent
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            ),
          },
        ]}
      />
    </Card>
  );
}

export default ServicesTabList;
