import { useTranslation } from "react-i18next";
import MainLayout from "../components/MainLayout";
import ContentHeader from "../components/ContentHeader";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import Card from "../components/CustomCard";
import Table from "../components/CustomTable";
export default function Home() {
  const { t } = useTranslation();
  const tabList = [
    {
      key: "tab1",
      tab: "tab1",
    },
    {
      key: "tab2",
      tab: "tab2",
    },
  ];

  return (
    <MainLayout>
      <ContentHeader
        title={t("common:dashboard_content_header_title")}
        subTitle={t("common:dashboard_content_header_sub_title")}
      />

      <Card
        style={{ width: "100%" }}
        title="Card title"
        tabList={tabList}
        activeTabKey={"tab1"}
        onTabChange={() => {}}
      >
        <Table
          columns={[
            {
              title: "Name",
              dataIndex: "name",
              key: "name",
              render: (text) => <a>{text}</a>,
            },
            {
              title: "Age",
              dataIndex: "age",
              key: "age",
            },
            {
              title: "Address",
              dataIndex: "address",
              key: "address",
            },
            {
              title: "Tags",
              key: "tags",
              dataIndex: "tags",
              render: (_, { tags }) => (
                <>
                  {tags.map((tag) => {
                    let color = tag.length > 5 ? "geekblue" : "green";
                    if (tag === "loser") {
                      color = "volcano";
                    }
                    return (
                      <div color={color} key={tag}>
                        {tag.toUpperCase()}
                      </div>
                    );
                  })}
                </>
              ),
            },
            {
              title: "Action",
              key: "action",
              render: (_, record) => (
                <div size="middle">
                  <a>Invite {record.name}</a>
                  <a>Delete</a>
                </div>
              ),
            },
          ]}
          dataSource={[
            {
              key: "1",
              name: "John Brown",
              age: 32,
              address: "New York No. 1 Lake Park",
              tags: ["nice", "developer"],
            },
            {
              key: "2",
              name: "Jim Green",
              age: 42,
              address: "London No. 1 Lake Park",
              tags: ["loser"],
            },
            {
              key: "3",
              name: "Joe Black",
              age: 32,
              address: "Sydney No. 1 Lake Park",
              tags: ["cool", "teacher"],
            },
          ]}
        />
      </Card>
    </MainLayout>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"])),
      // Will be passed to the page component as props
    },
  };
}
