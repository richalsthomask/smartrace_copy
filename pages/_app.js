import "../styles/globals.css";
import App from "../components/App";
import { appWithTranslation } from "next-i18next";

function MyApp({ Component, pageProps }) {
  return <App component={<Component {...pageProps} />} />;
}

export default appWithTranslation(MyApp);
