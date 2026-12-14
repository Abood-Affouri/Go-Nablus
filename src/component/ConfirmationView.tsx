

function ConfirmationView() {




    const bookingData = JSON.parse(localStorage.getItem("bookingData") || "{}");


    return (
        <>
     <div className="flex flex-col items-center text-center p-6 text-[#0F2A44]">

            <h1 className="text-2xl font-bold">
                You're All Set!
            </h1>

             <p className=" text-sm mt-2">
                Your booking is confirmed.
             </p>


     <div className="w-full max-w-[500px] bg-white rounded-xl p-6 mt-7 shadow-md text-[#0F2A44]">

          <div className="flex flex-col items-center gap-4 pb-5 border-b">

         <h3 className="font-bold text-lg">AUDI  {bookingData.Car}</h3>

          <p className="text-sm">Car Booking   </p>
                
          </div>


         <div className="flex flex-wrap py-5 gap-y-5 border-b">

            <div className="w-1/2">
               <p className="text-xs">PICK-UP</p>
                  <p className="text-sm font-bold">


                    {bookingData.pickDate}
                 </p>

            </div>



            <div className="w-1/2">


               <p className="text-xs">RETURN</p>

              <p className="text-sm font-bold">  
                           {bookingData.returnDate}


                </p>

               </div>




               <div className="w-1/2">

                <p className="text-xs">LOCATION</p>
                <p className="text-sm font-bold">    
                    {bookingData.location} </p>


                </div>



              <div className="w-1/2">

            <p className="text-xs">BOOKING NUMBER</p>

          <p className="text-sm font-bold"> {  bookingData.number}

             </p>
           </div>



     </div>

            <div className="flex flex-col gap-3 py-5 border-b">

              <div className="flex justify-between text-sm">
                 <span>Customer Name</span>


                 <strong>

             {bookingData.name}

              </strong>

              </div>

            <div className="flex justify-between text-sm">


            <span>Phone</span>

                 <strong>

            { bookingData.phone}

                </strong>

           </div>


            <div className="flex justify-between text-sm">
            <span>Email</span>
             <strong>{ bookingData.email}</strong>
             </div>

            </div>

            <div className="flex justify-between items-center pt-5">

              <div>

              <p className="text-xs font-bold">TOTAL</p>
               <strong>   {bookingData.total}</strong>
             <p className="text-xs">Taxes & fees included</p>

              </div>

              <strong className="text-2xl">$0</strong>

              </div>

             </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-6">

                    <button className=" bg-[#F5A623] hover:bg-[#6B7280] text-white px-6 py-3 rounded-lg text-sm">
                        View My Bookings
                    </button>

                    <button className="border border-[#0F2A44] px-6 py-3 rounded-lg text-sm">
                        Back to Home
                    </button>

                </div>

            </div>
        </>
    );
}

export default ConfirmationView;
