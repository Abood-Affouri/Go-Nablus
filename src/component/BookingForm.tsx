import { useState } from "react";
import { useEffect } from "react";
import BookedCar from "./BookedCar";
import { useCar } from "../hooks/useCar";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

function BookingForm() {
    const [saveError, setSaveError] = useState('');

    const [pickDate, setPickDate] = useState("");
    const [returnDate, setReturnDate] = useState("");

    const [days, setDays] = useState(0);

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [location, setLocation] = useState("");

    const { id } = useParams();
    const navigate = useNavigate();

    const { car: selectedCar, loading, error } = useCar(id);

    const calculateDays = () => {
        if (pickDate && returnDate) {
            const start = new Date(pickDate);
            const end = new Date(returnDate);

            const difference = end.getTime() - start.getTime();


            const result = difference / (1000 * 60 * 60 * 24);

            setDays(result > 0 ? result : 0);
        }


        else {
            setDays(0);
        }
    }

    useEffect(() => {
        calculateDays();
    }, [pickDate, returnDate])


    const carPrice = selectedCar ? Number(selectedCar.pricePerDay) : 0;
    if (loading) {
        return <p>Loading {loading}</p>
    }
    else if (error)
        return <p> {error}</p>

    if (!selectedCar) {
        return <p>No cars available</p>;
    }

    const total = days * carPrice;




    async function handleSubmit() {
        const bookingData = {
            customerName: name,
            carName: selectedCar?.name,
            pickupDate: pickDate,
            returnDate: returnDate,
            totalPrice: String(total),
            phone: phone,
            email: email,
            location: location,
            days: days
        };

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/bookings`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(bookingData)
            });

            if (!response.ok) {
                throw new Error("Booking failed");
            }

            const savedBooking = await response.json();

            navigate("/booking-confirmation", { state: savedBooking });

        } catch {

            setSaveError('Could not save booking. Please try again.');
        }
    }



    return (
        <>

            <div className="flex justify-between items-center gap-6">


                <div className="flex-1 bg-white p-4 rounded-xl flex flex-col gap-[24px]">


                    <div className="flex flex-col  flex-1  ">
                        <label htmlFor="name" className=" text-[11px]  font-bold mb-2 ">
                            Full name
                        </label>

                        <input id="name" value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="e.g Sarah Ahmad" className="w-full p-[8px]  rounded-lg text-[11px] " />

                    </div>


                    <div className=" flex   gap-4 flex-col md:flex-row">

                        <div className="flex flex-col flex-1">
                            <label htmlFor="phonenumber" className="text-[11px] font-bold mb-2">
                                Phone number
                            </label>

                            <input type="tel" id="phonenumber" placeholder="e.g +970 59 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} className="  w-full p-[11px]  rounded-lg text-[8px] " />
                        </div>

                        <div className="  flex flex-col flex-1" >


                            <label htmlFor="email" className=" text-[11px]   font-bold  mb-2">
                                Email

                            </label>

                            <input id="email" type="email" placeholder="e.g. sarah@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-[11px]  rounded-lg text-[8px] " />
                        </div>

                    </div>


                    <div className="flex gap-4   flex-col md:flex-row">

                        <div className="flex flex-col flex-1">

                            <label htmlFor="pickdate" className="text-[11px] font-bold mb-2">
                                Pick-up date
                            </label>


                            <input id="pickdate " type="date" value={pickDate} onChange={(e) => setPickDate(e.target.value)} className="  w-full  p-[11px] b  rounded-lg text-[11px] " />

                        </div>

                        <div className="flex  flex-col flex-1">
                            <label htmlFor="returndate " className="text-[11px] font-bold   mb-2 ">
                                Return date

                            </label>


                            <input type="date" id="returndate" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} className="w-full p-[11px]  border   border-gray-100 rounded-lg text-[11px] " />


                        </div>

                    </div>


                    <div className="flex flex-col flex-1">

                        <label htmlFor="location " className="text-[11px] font-bold mb-2 ">
                            pick-up location
                        </label>

                        <input type="text" id="location " value={location} onChange={(e) => setLocation(e.target.value)} className="w-full p-[11px] border border-gray-100 rounded-lg text-[11px] " />

                    </div>

                </div>



            </div>

            {

                saveError && <p className="text-sm text-red-600">{saveError}</p>
            };

            <BookedCar handleSubmit={handleSubmit} days={days} carPrice={carPrice} selectedCar={selectedCar} />



        </>
    )

}

export default BookingForm;
