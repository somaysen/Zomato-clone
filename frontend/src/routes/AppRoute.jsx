
import { Routes, Route } from "react-router-dom";
import Home from "../pages/auth/user.auth/Home";
import UserRegister from "../pages/auth/user.auth/UserRegister";
import UserLogin from "../pages/auth/user.auth/UserLogin";
import FoodPartnerRegister from "../pages/auth/FP.auth/FoodPartnerRegister";
import FoodPartnerLogin from "../pages/auth/FP.auth/FoodPartnerLogin";
import FoodHome from "../pages/auth/FP.auth/FoodHome";
import FoodLogout from "../pages/auth/FP.auth/foodLogout";
import UserLogout from "../pages/auth/user.auth/UserLogout";


function AppRoute() {
  return (
     <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/food" element={<FoodHome/>}/>
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/logout" element={<UserLogout />} />
        <Route path="/food-partner/register" element={<FoodPartnerRegister />} />
        <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
        <Route path="/food-partner/logout" element={<FoodLogout />} />
      </Routes>
     </div>
  )
}

export default AppRoute