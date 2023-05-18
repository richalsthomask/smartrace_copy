import { Locale } from "../../../i18n-config";
import { getDictionary } from "../../../get-dictionary";
import { useEffect } from "react";

export default async function Home({
  params: { lang },
}: {
  params: { lang: Locale };
}) {
  const dictionary: any = await getDictionary(lang);

  console.log("disctiobnal", typeof dictionary);

  return (
    <div>
      <p>Current locale: {lang}</p>
      {dictionary["header"].dashboard}
    </div>
  );
}
