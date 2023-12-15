import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const RecieptSvg = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.8333 17.5H5.83333C4.94928 17.5 4.10143 17.1488 3.47631 16.5237C2.85119 15.8986 2.5 15.0507 2.5 14.1667V4.16667C2.5 3.72464 2.67559 3.30072 2.98816 2.98816C3.30072 2.67559 3.72464 2.5 4.16667 2.5H12.5C12.942 2.5 13.366 2.67559 13.6785 2.98816C13.9911 3.30072 14.1667 3.72464 14.1667 4.16667V15C14.1667 16.3808 14.4525 17.5 15.8333 17.5Z"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="1.66667"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M17.5 8.33332C17.5 7.8913 17.3244 7.46737 17.0119 7.15481C16.6993 6.84225 16.2754 6.66666 15.8334 6.66666H14.1667V15.4167C14.1667 16.5667 14.6834 17.5 15.8334 17.5C16.9834 17.5 17.5 16.5667 17.5 15.4167V8.33332Z"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="1.66667"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M10.8333 9.16668H5.83331M10.8333 5.83334H5.83331M8.33331 12.5H5.83331"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="1.66667"
      stroke-linecap="round"
    />
  </svg>
);

const RecieptIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={RecieptSvg} {...props} />
);

export default RecieptIcon;
