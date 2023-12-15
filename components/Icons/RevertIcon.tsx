import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const RevertSvg = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.14289 5.23809L4.28574 2.38095H10C11.5216 2.38082 13.0083 2.83607 14.2689 3.68812C15.5295 4.54017 16.5062 5.75001 17.0734 7.1619C17.4257 8.03905 17.6191 8.99714 17.6191 10C17.6191 12.0207 16.8164 13.9586 15.3875 15.3875C13.9587 16.8163 12.0207 17.619 10 17.619C7.97933 17.619 6.0414 16.8163 4.61255 15.3875C3.1837 13.9586 2.38098 12.0207 2.38098 10C2.38098 8.58095 2.73336 6.69333 3.84574 5.15143"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="0.952381"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M10 5.2381V10H12.8571"
      stroke={colors.DEEPRESERVOIR}
      stroke-width="0.952381"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const RevertIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={RevertSvg} {...props} />
);

export default RevertIcon;
