
type BookedCarProps = {
    days: number;
    carPrice: number;
};

const BookedCar = ({ days, carPrice ,handleSubmit}:any) => {

 /*   type BookedCarProps = {
    days: number;
    carPrice: number;
};*/

    const total = days * carPrice;



    return (


        <>
            <div className="flex-1 bg-white p-4 rounded-xl flex flex-col gap-4">

                <img src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800" alt="audi"className="w-full h-50 rounded-lg" />



                <h2 className=" text-[26px] font-bold">AUDI</h2>
                <p>Price: {carPrice} / day</p>

                <p>rental duration: {days} days</p>



                <p>Total: {total}</p>

                <button  onClick={handleSubmit}  className="bg-[#0F2A44]   text-black-[30px]  p-3  rounded-lg">


                    Continue
                </button>

            </div>
        </>
  
);
}

export default BookedCar;
