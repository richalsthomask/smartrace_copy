import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const MinusSquareSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.6663 8.5H5.33301C5.05967 8.5 4.83301 8.27333 4.83301 8C4.83301 7.72667 5.05967 7.5 5.33301 7.5H10.6663C10.9397 7.5 11.1663 7.72667 11.1663 8C11.1663 8.27333 10.9397 8.5 10.6663 8.5Z"
      fill={colors.SILVERSNIPPET}
    />
    <path
      d="M9.99967 15.1666H5.99967C2.37967 15.1666 0.833008 13.62 0.833008 9.99998V5.99998C0.833008 2.37998 2.37967 0.833313 5.99967 0.833313H9.99967C13.6197 0.833313 15.1663 2.37998 15.1663 5.99998V9.99998C15.1663 13.62 13.6197 15.1666 9.99967 15.1666ZM5.99967 1.83331C2.92634 1.83331 1.83301 2.92665 1.83301 5.99998V9.99998C1.83301 13.0733 2.92634 14.1666 5.99967 14.1666H9.99967C13.073 14.1666 14.1663 13.0733 14.1663 9.99998V5.99998C14.1663 2.92665 13.073 1.83331 9.99967 1.83331H5.99967Z"
      fill={colors.SILVERSNIPPET}
    />
  </svg>
);

const MinusSquareIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={MinusSquareSvg} {...props} />
);

export default MinusSquareIcon;
