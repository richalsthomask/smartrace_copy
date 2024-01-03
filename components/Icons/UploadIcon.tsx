import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const UploadSvg = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M25.2585 14.8163C24.6758 10.227 20.7465 6.66699 15.9998 6.66699C12.3252 6.66699 9.13317 8.81499 7.67584 12.2003C4.81184 13.0563 2.6665 15.7603 2.6665 18.667C2.6665 22.343 5.65717 25.3337 9.33317 25.3337H23.9998C26.9412 25.3337 29.3332 22.9417 29.3332 20.0003C29.3311 18.8051 28.9287 17.6451 28.1901 16.7054C27.4515 15.7658 26.4194 15.1007 25.2585 14.8163ZM17.3332 18.667V22.667H14.6665V18.667H10.6665L15.9998 12.0003L21.3332 18.667H17.3332Z"
      fill={colors.WESTSIDE}
    />
  </svg>
);

const UploadIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={UploadSvg} {...props} />
);

export default UploadIcon;
