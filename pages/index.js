import MainLayout from "../components/MainLayout";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";

export default function Home() {
  return <MainLayout></MainLayout>;
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
      // Will be passed to the page component as props
    },
  };
}
