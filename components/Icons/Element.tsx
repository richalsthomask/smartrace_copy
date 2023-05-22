import { colors } from "../../lib/constants";
import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";

const ElementSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.33317 13.2666V2.73325C7.33317 1.73325 6.9065 1.33325 5.8465 1.33325H3.15317C2.09317 1.33325 1.6665 1.73325 1.6665 2.73325V13.2666C1.6665 14.2666 2.09317 14.6666 3.15317 14.6666H5.8465C6.9065 14.6666 7.33317 14.2666 7.33317 13.2666Z"
      fill={colors.BLACKSWAN}
    />
    <path
      opacity="0.4"
      d="M14.3332 13.0934V10.2401C14.3332 9.37341 13.6665 8.66675 12.8465 8.66675H10.1532C9.33317 8.66675 8.6665 9.37341 8.6665 10.2401V13.0934C8.6665 13.9601 9.33317 14.6667 10.1532 14.6667H12.8465C13.6665 14.6667 14.3332 13.9601 14.3332 13.0934Z"
      fill={colors.BLACKSWAN}
    />
    <path
      opacity="0.4"
      d="M14.3332 5.75992V2.90659C14.3332 2.03992 13.6665 1.33325 12.8465 1.33325H10.1532C9.33317 1.33325 8.6665 2.03992 8.6665 2.90659V5.75992C8.6665 6.62659 9.33317 7.33325 10.1532 7.33325H12.8465C13.6665 7.33325 14.3332 6.62659 14.3332 5.75992Z"
      fill={colors.BLACKSWAN}
    />
  </svg>
);

const ElementIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ElementSvg} {...props} />
);

export default ElementIcon;
