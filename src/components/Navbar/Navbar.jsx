import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  NavbarMenuItem,
} from "@heroui/react";
import { useContext } from "react";

import { useEffect, useState } from "react";

import { Link, Navigate, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import useProfileData from "../../hooks/useProfileData/useProfileData";
import NavbarLogo from './../NavbarLogo/NavbarLogo';



export default function MyNavbar() {
  const navigate =   useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { userLogin, setUserLogin } = useContext(AuthContext);
   const loggedMenuItems = ["Home", "Log Out"];
  const unLoggedMenuItems = ["Login", "Register"];
  const {data:logedUser} =useProfileData();
  // console.log(logedUser?.data.data.user);
  
  ///////////////
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  ///////////
   
  function logOut(){
    localStorage.removeItem("userToken");
    setUserLogin(null);
    navigate("/login");
  }

  return (
    <Navbar
      onMenuOpenChange={setIsMenuOpen}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#3E295B]/90 backdrop-blur-md shadow-lg shadow-violet-950/40  text-violet-300"
          : "bg-[#3E295B] shadow-none text-violet-300"
      }`}
    >
      <NavbarBrand>
        <NavbarLogo />
        <p className="ms-3 bg-gradient-to-r from-violet-300 via-white to-violet-300 bg-clip-text text-transparent text-2xl font-extrabold tracking-tight">
          <Link to="/home">Nexora</Link>
        </p>
      </NavbarBrand>

      <NavbarContent as="div" justify="end">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          className="sm:hidden  cursor-pointer"
        />
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          {userLogin !== null && (
            <NavbarItem>
              <Link color="foreground" to="/home">
                Home
              </Link>
            </NavbarItem>
          )}

          {userLogin == null && (
            <>
              <NavbarItem>
                <Link aria-current="page" color="secondary" to="/login">
                  Login
                </Link>
              </NavbarItem>
              <NavbarItem>
                <Link color="foreground" to="/register">
                  Register
                </Link>
              </NavbarItem>
            </>
          )}
        </NavbarContent>
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform outline-none ring-2 ring-violet-400 hover:ring-2 hover:ring-violet-800 cursor-pointer "
              color="secondary"
              name="Jason Hughes"
              size="sm"
              src={logedUser?.data.data.user.photo}
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile">
              <Link className="w-full block" to="/profile">
                My Profile
              </Link>
            </DropdownItem>
            <DropdownItem key="logout" color="danger" onClick={()=>{logOut()} }>
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>

      <NavbarMenu className="text-[#3E295B]/70">
        {userLogin ? loggedMenuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
            onClick={item ==="Log Out" && function (){logOut()}}
              className="w-full block"
              color={
                index === 2
                  ? "primary"
                  : index ===loggedMenuItems.length - 1
                    ? "danger"
                    : "foreground"
              }
              to={item==="Log Out" ? "/login": `/${item}`} 
              size="lg"
            >
              {item}
            </Link>
          </NavbarMenuItem>
        )):
        unLoggedMenuItems.map((item, index) => (
          <NavbarMenuItem key={`${item}-${index}`}>
            <Link
              className="w-full block"
              color={
                index === 2
                  ? "primary"
                  : index ===unLoggedMenuItems.length - 1
                    ? "danger"
                    : "foreground"
              }
              to={`/${item}`}
              
              size="lg"
            >
              {item}
            </Link>
          </NavbarMenuItem>
        ))
      
      }
      </NavbarMenu>
    </Navbar>
  );
}
