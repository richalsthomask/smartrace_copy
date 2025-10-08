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
import useMenu from "../../hooks/useMenu";

function ServicesTabList() {
  const router = useRouter();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const menu = useMenu();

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
  const { proofingDashboardCountFetching, proofingDashboardCounts } =
    useSelector((state: any) => state.proofinRequest);
  const {
    transferRequestDashboardCountsFetchingStatus,
    transferRequestDashboardCounts,
  } = useSelector((state: any) => state.transferRequest);
  const {
    registrationRenewalDashboardCounts,
    registrationRenewalDashboardCountsFetchingStatus,
  } = useSelector((state: any) => state.registrationRenewal);

  useEffect(() => {
    setActiveTabKey(1);
  }, []);

  const onChange = (key: number) => {
    setActiveTabKey(key);
  };

  useEffect(() => {
    if (tarsisDashboardCountsFetchingStatus === "succeeded") {
      if (tarsisDashboardCounts?.DashboardCounts?.length > 0) {
        const selected = tarsisDashboardCounts?.DashboardCounts[0];
        setSelectedTarsisStatusName(selected?.statusId);
      }
    }
    if (proofingDashboardCountFetching === "succeeded") {
      if (proofingDashboardCounts?.length > 0) {
        const selected = proofingDashboardCounts[0];
        setSelectedProofingName(selected?.statusId);
      }
    }
    if (transferRequestDashboardCountsFetchingStatus === "succeeded") {
      if (transferRequestDashboardCounts?.length > 0) {
        const selected = transferRequestDashboardCounts[0];
        setSelectedTransferName(selected?.statusId);
      }
    }
    if (registrationRenewalDashboardCountsFetchingStatus === "succeeded") {
      if (registrationRenewalDashboardCounts?.length > 0) {
        const selected = registrationRenewalDashboardCounts[0];
        setSelectedRenewalName(selected?.statusId);
      }
    }
  }, [
    tarsisDashboardCountsFetchingStatus,
    tarsisDashboardCounts,
    proofingDashboardCountFetching,
    proofingDashboardCounts,
    transferRequestDashboardCountsFetchingStatus,
    transferRequestDashboardCounts,
    registrationRenewalDashboardCounts,
    registrationRenewalDashboardCountsFetchingStatus,
  ]);

  useEffect(() => {
    if (activeTabKey === 1) {
      if (selectedTarsisStatusName) {
        setCurrentPageForTarsis(1);
        dispatch(
          getTarsisList({
            beginIndex: "",
            endIndex: "",
            status: selectedTarsisStatusName,
          }) as any
        );
      }
    } else if (activeTabKey === 2) {
      setCurrentPageForProofing(1);
      if (selectedProofingName) {
        dispatch(
          getProofingList({
            beginIndex: "",
            endIndex: "",
            type: selectedProofingName,
          }) as any
        );
      }
    } else if (activeTabKey === 3 || activeTabKey === 5) {
      setCurrentPageForTransfer(1);
      if (selectedTransferName) {
        dispatch(
          getTransferRequestList({
            beginIndex: "",
            endIndex: "",
            status: selectedTransferName,
          }) as any
        );
      }
    } else if (activeTabKey === 4) {
      setCurrentPageForRenewal(1);
      if (selectedRenewalName) {
        dispatch(
          getRegistrationRenewalList({
            beginIndex: "",
            endIndex: "",
            status: selectedRenewalName,
          }) as any
        );
      }
    }
  }, [
    dispatch,
    activeTabKey,
    selectedTarsisStatusName,
    selectedProofingName,
    selectedTransferName,
    selectedRenewalName,
  ]);

  useEffect(() => {
    if (activeTabKey === 1) {
      dispatch(getTarsisDashBoard({}) as any);
    } else if (activeTabKey === 2) {
      dispatch(getProofingDashBoard({}) as any);
    } else if (activeTabKey === 3 || activeTabKey === 5) {
      dispatch(getTransferDashBoard({}) as any);
    } else if (activeTabKey === 4) {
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
            permissionKey: "SupportServices/ManageTarsisAppointment",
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
            permissionKey: "SupportServices/ProofingMaster",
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
            permissionKey: "SupportServices/TransferRequest",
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
            key: 5,
            permissionKey: "SupportServices/ImportRequest",
            label: (
              <TabTitle active={activeTabKey == 5}>
                {t("common:Import")}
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
            permissionKey: "SupportServices/ManageRenewal",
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
        ]?.filter((item) => {
          return menu?.menus
            ?.find((val: { key: string }) => val.key === "/SupportServices")
            ?.subComponents?.find(
              (subItem: { MenuURL: string }) =>
                subItem.MenuURL === item.permissionKey
            );
        })}
      />
      <style>
        {`
          .ant-card-body{
          margin-top:-15px
          }
          `}
      </style>
    </Card>
  );
}

export default ServicesTabList;
