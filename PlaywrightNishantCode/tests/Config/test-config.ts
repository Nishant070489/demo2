import { RandomDataUtil } from "../Utils/Randomutils"; // 👈 Fixed import path

export const Test_Configu = {
  baseURL: "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
  username: "Admin",
  password: "admin123",
  authFile: "playwright/.auth/user.json",
};

export const UserDetails = {
  employeeName: "a",
  usernameIn_ADD: RandomDataUtil.username(),
  passwordIn_ADD: "Nishant@12345",
  updateName: "Nishant_123",
};

export const PIM_Details = {
  firstName: "__Nishant__",
  middlename: "-------",
  lastName: "Chaurasiya",
  employeeId: "9999",

  // Personal Details
  licenceNumber: "MP0920231234567",
};