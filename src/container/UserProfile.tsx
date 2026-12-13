
import Userprofileform from "../component/Userprofileform";

import { Navbar } from "../component/Navbar";

import ProfileSide from "../component/ProfileSide";
import Footer from "../component/Footer";






function UserProfile(){
    return(
        <>
        <Navbar/>

        <h1 className="text-3xl font-bold    text-[#0F2A44]    m-8">My Profile</h1>

        <div className="flex flex-col md:flex-row gap-6 m-8 flex-1 items-start ">
        <Userprofileform/>

        <ProfileSide/>

        
        </div>
        

        <Footer/>
        </>
    );



}

export default UserProfile;
