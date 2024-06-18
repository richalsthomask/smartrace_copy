import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const ADInvoiceSvg = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path
      d="M9.16665 9.16667H6.66665M11.6666 5.83334H6.66665M3.33331 15.5383V6.71167C3.33331 4.33334 3.33331 3.14501 4.06581 2.40584C4.79748 1.66667 5.97665 1.66667 8.33331 1.66667H11.6666C14.0233 1.66667 15.2025 1.66667 15.9341 2.40584C16.6666 3.14417 16.6666 4.33334 16.6666 6.71167V15.5383C16.6666 16.7975 16.6666 17.4275 16.2816 17.6758C15.6525 18.0808 14.68 17.2308 14.1908 16.9225C13.7866 16.6675 13.585 16.5408 13.36 16.5333C13.1183 16.525 12.9125 16.6475 12.4758 16.9225L10.8833 17.9267C10.4533 18.1975 10.2391 18.3333 9.99998 18.3333C9.76081 18.3333 9.54665 18.1975 9.11665 17.9267L7.52498 16.9225C7.11998 16.6675 6.91831 16.5408 6.69415 16.5333C6.45165 16.525 6.24581 16.6475 5.80915 16.9225C5.31998 17.2308 4.34748 18.0808 3.71748 17.6758C3.33331 17.4275 3.33331 16.7983 3.33331 15.5383Z"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="1.25"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const ADInvoiceIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ADInvoiceSvg} {...props} />
);

export default ADInvoiceIcon;
