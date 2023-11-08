import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const DoubleArrowRightSvg = () => (
  <svg
    width="44"
    height="40"
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M20.1666 34.8333L31.1666 22L20.1666 9.16667"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="2.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M12.8333 34.8333L23.8333 22L12.8333 9.16667"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="2.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const DoubleArrowRightIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={DoubleArrowRightSvg} {...props} />
);

export default DoubleArrowRightIcon;
