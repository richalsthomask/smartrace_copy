import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import React from "react";
import { useTranslation } from "react-i18next";
import MainLayout from "../../../components/MainLayout";
import ContentHeader from "../../../components/ContentHeader";
import GalleryContent from "../../../components/Media/Gallery";
import Buttons from "../../../components/Buttons";
import { useDispatch } from "react-redux";
import { formModalToggler } from "../../../store/slices/commonSlice";
import { setSelectedVideo } from "../../../store/slices/videoSlice";

function Gallery() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:media_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_media_management"),
          },
          {
            title: t("common:bread_crumb_title_gallery"),
          },
        ]}
        buttonSectionChildren={
          <Buttons.Button
            onClick={() => {
              dispatch(formModalToggler(true));
              dispatch(setSelectedVideo(null));
            }}
          >
            {t("common:btn_text_add_video")}
          </Buttons.Button>
        }
      />
      <GalleryContent />
    </MainLayout>
  );
}

export default Gallery;

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, [
        "common",
        "form",
        "validation",
      ])),
      // Will be passed to the page component as props
    },
  };
}
