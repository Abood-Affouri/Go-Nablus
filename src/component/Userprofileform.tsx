import { useState } from "react";



function Userprofileform(){

const[name,setName]=useState("");
const[phone,setPhone]=useState("");
const[address,setAddress]=useState("");
const[email,setEmail]=useState("");
const[profileimg,setProfileimg]=useState("https://www.istockphoto.com/illustrations/profile-picture");


function handleImageChange(e: any) 
{
    const file = e.target.files[0];

    if (file) {
        setProfileimg(URL.createObjectURL(file));
    }
}



 function handleSubmit(e:any)
 { 

e.preventDefault();
const userProfileData={name,phone,address,email};
console.log(userProfileData);


}




    return(
<>



<div className="flex flex-col items-center mb-6 gap-3">

    <img
        src={profileimg}
        alt="personal profile photo"
        className="w-28 h-28 rounded-full shadow-md  "
    />

    <label className="bg-[#0F2A44] text-white px-5 py-2 rounded-lg cursor-pointer hover:bg-[#183D5C] transition">
        Change Profile Photo

        <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
        />
    </label>

</div>




<form action="\register "  method="post"  onSubmit={handleSubmit} className=" rounded-[14px] bg-white mt-4 p-4 md:p-6 w-full md:w-2/3 lg:w-1/2 flex flex-col gap-4 ">
        <div className="p-4 text-sm"  >
        <label htmlFor="name"  > Full Name  </label>
        <br></br>
        


        <input type="text" name="name" id="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Enter your Full Name" required/>

        </div>

        <div className="p-4 text-sm">
        <label htmlFor="email">Email   </label>
            <br></br>


        <input type="email" id="email" name="email" placeholder="Enter your email address" value={email} onChange={(e)=>setEmail(e.target.value)}  required/>

        </div>

        <div className="p-4 text-sm ">


        <label htmlFor="phone">Phone Number </label>
            <br></br>


        <input type="tel" name="phone" id="phone" placeholder="Enter your phone number" value={phone} onChange={(e)=>setPhone((e).target.value)} required/>

        </div>

        <div className="p-4  text-sm ">
        <label htmlFor="address">Address  </label>


            <br></br>
        <input type="text" name="address" id="address" placeholder="Enter your address" value={address} onChange={(e)=>setAddress(e.target.value)} required/>
        </div>


<button type="submit" className=" bg-[#F5A623] rounded-xl p-2 m-4 w-[140px]"> Save Changes </button>

    </form>




</>

    );



}

export default Userprofileform;