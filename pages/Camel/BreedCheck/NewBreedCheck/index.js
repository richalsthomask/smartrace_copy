import React from "react";
import { useTranslation } from "react-i18next";
import BreedCheckForm from "../../../../components/Camel/BreedCheck/BreedCheckForm";
import MainLayout from "../../../../components/MainLayout";
import ContentHeader from "../../../../components/ContentHeader";
import Link from "next/link";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useRouter } from "next/router";
import { Card } from "antd";

function NewBreedCheck() {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <MainLayout>
      <ContentHeader
        title={t("common:camel_management_content_header_title")}
        breadCrumb
        breadCrumbs={[
          {
            title: t("common:bread_crumb_title_camel_management"),
          },
          {
            title: (
              <Link href="/Camel/BreedCheck/" locale={router?.locale}>
                {t("common:bread_crumb_title_breed_check")}
              </Link>
            ),
          },
          {
            title: t("common:bread_crumb_title_new_breed_check"),
          },
        ]}
      />
      <Card>
        <BreedCheckForm />
      </Card>
    </MainLayout>
  );
}

export default NewBreedCheck;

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
