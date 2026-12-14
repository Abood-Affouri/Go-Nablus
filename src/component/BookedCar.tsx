
type BookedCarProps = {
    days: number;
    carPrice: number;
};

const BookedCar = ({ days, carPrice ,handleSubmit,selectedCar}:any) => {

 /*   type BookedCarProps = {
    days: number;
    carPrice: number;
};*/

    const total = days * carPrice;



    return (


        <>
            <div className="flex-1 bg-white p-4 rounded-xl flex flex-col gap-4">

                <img src={selectedCar.image} alt="cars"  className="w-full h-50 rounded-lg" />



                <h2 className=" text-[26px] font-bold"> {selectedCar.name}</h2>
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
