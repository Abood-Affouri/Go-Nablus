
function Navbar(){
    return(

        <div> 


<nav className=" flex flex-row bg-amber  justify-center gap-5 w-full text-xl bg-white max-w-full h-[70px] pt-[20px] " >
    <a href="#home" className=" hover:underline hover:decoration-yellow-500 text-[#0F2A44] ">Home</a>
    <a href="#cars" className=" hover:underline hover:decoration-yellow-500 text-[#0F2A44]">Cars</a>
    <a href="#faQ" className=" hover:underline hover:decoration-yellow-500 text-[#0F2A44]">FAQ</a>
    <a href="#contact "className=" hover:underline hover:decoration-yellow-500 text-[#0F2A44]">Contact</a>

</nav>

<i className=" text-[#0F2A44] fa-solid fa-car fixed left-[10px] top-6  "> <span> Go Nablus </span></i>

<button className=" right-12   text-sm  hover:bg-gray-500  rounded-2xl bg-amber-300 p-2 fixed top-4 ">Login/SignUp</button>
        </div>

    );
}
export {Navbar};