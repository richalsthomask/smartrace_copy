import { useMutation } from "react-query";
import { useAxios } from "../context/axiosContext";

const useLanguageSwitch = () => {
  const axios = useAxios();

  return useMutation(async () => {
    return {};
  });
};
export default useLanguageSwitch;
