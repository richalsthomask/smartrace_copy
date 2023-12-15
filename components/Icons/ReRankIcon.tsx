import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const ReRankSvg = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.3033 15.3033C14.4312 16.1755 13.3574 16.819 12.1772 17.1771C10.9969 17.5351 9.74655 17.5965 8.53687 17.3559C7.32719 17.1153 6.19552 16.58 5.24211 15.7976C4.2887 15.0151 3.54296 14.0096 3.07097 12.8701C2.59898 11.7306 2.41529 10.4923 2.53618 9.26489C2.65706 8.03746 3.0788 6.85877 3.76402 5.83325C4.44924 4.80773 5.3768 3.96703 6.46454 3.38561C7.55228 2.8042 8.76662 2.50001 10 2.5C13.3817 2.5 15.4317 4.75417 17.5 7.08333"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="1.25"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M17.5 3.75V7.08333H14.1667"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="1.25"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const ReRankIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ReRankSvg} {...props} />
);

export default ReRankIcon;
