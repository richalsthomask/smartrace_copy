import { TabTitle } from "../Titles";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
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

  const [currentPageForTarsis, setCurrentPageForTarsis] = useState(1);
  const [pageSizeForTarsis, setPageSizeForTarsis] = useState(10);
  const [currentPageForRenewal, setCurrentPageForRenewal] = useState(1);
  const [pageSizeForRenewal, setPageSizeForRenewal] = useState(10);
  const [currentPageForProofing, setCurrentPageForProofing] = useState(1);
  const [pageSizeForProofing, setPageSizeForProofing] = useState(10);
  const [currentPageForTransfer, setCurrentPageForTransfer] = useState(1);
  const [pageSizeForTransfer, setPageSizeForTransfer] = useState(10);
  const [selectedTarsisStatusName, setSelectedTarsisStatusName] =
    useState<any>(null);
  const [selectedProofingName, setSelectedProofingName] = useState<any>(1);
  const [selectedTransferName, setSelectedTransferName] = useState<any>(1);
  const [selectedRenewalName, setSelectedRenewalName] = useState<any>(1);
  const [activeTabKey, setActiveTabKey] = useState<number>(1);

  const { tarsisDashboardCounts, tarsisDashboardCountsFetchingStatus } =
    useSelector((state: any) => state.tarsisAppointment);

  useEffect(() => {
    dispatch(getTarsisDashBoard({}) as any);
    setActiveTabKey(1);
  }, []);

  const onChange = (key: number) => {
    setActiveTabKey(key);
  };

  console.log("tarsisDashboardCounts", tarsisDashboardCounts);
  console.log("selectedTarsisStatusName", selectedTarsisStatusName);
  useEffect(() => {
    if (tarsisDashboardCountsFetchingStatus === "succeeded") {
      if (tarsisDashboardCounts?.DashboardCounts?.length > 0) {
        const selected = tarsisDashboardCounts?.DashboardCounts[0];
        console.log("selected", selected);
        setSelectedTarsisStatusName(selected?.statusId);
      }
    }
  }, [tarsisDashboardCountsFetchingStatus, tarsisDashboardCounts]);

  useEffect(() => {
    if (activeTabKey === 1) {
      if (selectedTarsisStatusName) {
        setCurrentPageForTarsis(1);
        dispatch(
          getTarsisList({
            beginIndex: 0,
            endIndex: 9,
            status: selectedTarsisStatusName,
          }) as any
        );
      }
    } else if (activeTabKey === 2) {
      setCurrentPageForProofing(1);
      setSelectedProofingName(1);
      dispatch(
        getProofingList({
          beginIndex: 0,
          endIndex: 9,
          type: 1,
        }) as any
      );
      dispatch(getProofingDashBoard({}) as any);
    } else if (activeTabKey === 3) {
      setCurrentPageForTransfer(1);
      setSelectedTransferName(1);
      dispatch(
        getTransferRequestList({
          beginIndex: 0,
          endIndex: 9,
          status: 1,
        }) as any
      );
      dispatch(getTransferDashBoard({}) as any);
    } else if (activeTabKey === 4) {
      setCurrentPageForRenewal(1);
      setSelectedRenewalName(1);
      dispatch(
        getRegistrationRenewalList({
          beginIndex: 0,
          endIndex: 9,
          status: 1,
        }) as any
      );
      dispatch(getRenewalDashBoard({}) as any);
    }
  }, [dispatch, activeTabKey, selectedTarsisStatusName]);

  return (
    <Card
      title={
        <CardTitle title={t("common:services_card_title")} subTitle={false} />
      }>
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
                currentPage={currentPageForTarsis}
                setCurrentPage={setCurrentPageForTarsis}
                pageSize={pageSizeForTarsis}
                setPageSize={setPageSizeForTarsis}
                selectedTarsisStatusName={selectedTarsisStatusName}
                setSelectedTarsisStatusName={setSelectedTarsisStatusName}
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
                currentPage={currentPageForProofing}
                setCurrentPage={setCurrentPageForProofing}
                pageSize={pageSizeForProofing}
                setPageSize={setPageSizeForProofing}
                selectedProofingName={selectedProofingName}
                setSelectedProofingName={setSelectedProofingName}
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
                currentPage={currentPageForTransfer}
                setCurrentPage={setCurrentPageForTransfer}
                pageSize={pageSizeForTransfer}
                setPageSize={setPageSizeForTransfer}
                selectedTransferName={selectedTransferName}
                setSelectedTransferName={setSelectedTransferName}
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
                currentPage={currentPageForRenewal}
                setCurrentPage={setCurrentPageForRenewal}
                pageSize={pageSizeForRenewal}
                setPageSize={setPageSizeForRenewal}
                selectedRenewalName={selectedRenewalName}
                setSelectedRenewalName={setSelectedRenewalName}
              />
            ),
          },
        ]}
      />
    </Card>
  );
}

export default ServicesTabList;
