
function ProfileSide(){



return(

<>

<div className=" flex flex-col gap-5 p-5 text-lg text-[#0F2A44] shadow-xl h-[300px] w-full md:w-1/6 rounded-2xl ">

        <div >
            <a href="#" className=" hover:underline ">  Personal Profile </a>
        </div>

        <div>
            <a href="#" className="  hover:underline ">My Favorites </a>
        </div>

        <div>
            <a href="#" className=" hover:underline ">My Bookings</a>
        </div>

        <div>
            <a href="#" className=" hover:underline ">Payment Methods </a>
        </div>

        <a href="#" className=" hover:underline ">Alert prefernces </a>

        <br/>
        <br/>
        <hr/>
        <br/>
        <a href="#" className="  text-red-500 hover:underline "> <i className="fa-solid  fa-right-from-bracket ">  </i> Sign Out </a>

    </div>




</>


);

}

export default ProfileSide;