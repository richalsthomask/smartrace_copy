import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const UploadSvg = () => (
  <svg
    width="35"
    height="35"
    viewBox="0 0 35 35"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M17.5 21.875V2.91666M17.5 2.91666L21.875 8.02083M17.5 2.91666L13.125 8.02083"
      stroke="#425061"
      stroke-width="2.1875"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M11.6667 32.0833H23.3334C27.4575 32.0833 29.5211 32.0833 30.8015 30.8029C32.0834 29.5196 32.0834 27.459 32.0834 23.3333V21.875C32.0834 17.7508 32.0834 15.6887 30.8015 14.4069C29.6815 13.2869 27.9636 13.1454 24.7917 13.1279M10.2084 13.1279C7.03648 13.1454 5.31856 13.2869 4.19856 14.4069C2.91669 15.6887 2.91669 17.7508 2.91669 21.875V23.3333C2.91669 27.459 2.91669 29.521 4.19856 30.8029C4.63606 31.2404 5.16398 31.5277 5.83335 31.7173"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="2.1875"
      stroke-linecap="round"
    />
  </svg>
);

const UploadIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={UploadSvg} {...props} />
);

export default UploadIcon;
