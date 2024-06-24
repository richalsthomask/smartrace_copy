const useLoggedInUserDetails = () => {
  let adminDetailsTemp: string | null = "";
  let menuLayout: string | null = "";
  let adminDetails: {
    UserName: string;
    Password: any;
    FirstName: string;
    LastName: string;
    Email: any;
    Phone: string;
    IsActive: boolean;
    IsActiveString: string;
    BeCode: number;
    DisplayBeCode: any;
    Profile: { ProfileId: number; ProfileDescription: any };
    IsResetPwd: boolean;
    WrongPwdAttempts: number;
    BlockStatus: boolean;
    BlockStatusString: string;
    PwdExpirtDate: string;
    IsPowerUser: boolean;
    ShowLabSubstance: boolean;
    Id: number;
    IdLong: number;
    CreatedDate: string;
    ModifiedDate: any;
    CreatedBy: any;
    ModifiedBy: any;
    LabSampleSend: boolean;
    PreSampleSend: boolean;
  } | null = {
    LastName: "",
    FirstName: "",
    UserName: "",
    Password: null,
    Email: null,
    Phone: "",
    IsActive: true,
    IsActiveString: "",
    BeCode: 0,
    DisplayBeCode: null,
    Profile: {
      ProfileId: 0,
      ProfileDescription: null,
    },
    IsResetPwd: false,
    WrongPwdAttempts: 0,
    BlockStatus: false,
    BlockStatusString: "",
    PwdExpirtDate: "",
    IsPowerUser: false,
    ShowLabSubstance: false,
    Id: 1,
    IdLong: 0,
    CreatedDate: "",
    ModifiedDate: null,
    CreatedBy: null,
    ModifiedBy: null,
    LabSampleSend: false,
    PreSampleSend: false,
  };

  if (typeof window !== "undefined") {
    menuLayout = window.sessionStorage.getItem("smart_race_web_menu_layout");
    adminDetailsTemp = window.sessionStorage.getItem(
      "smart_race_admin_details"
    );
  }

  if (typeof adminDetailsTemp === "string") {
    adminDetails = JSON.parse(adminDetailsTemp);
  }

  return {
    menuLayout: menuLayout,
    adminDetails: adminDetails,
  };
};

export default useLoggedInUserDetails;
