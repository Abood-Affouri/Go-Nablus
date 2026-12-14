import { useState } from "react";
import { useNavigate } from "react-router-dom";
import hero from "../assets/cars/car-1.jpg";
import rangeRover from "../assets/cars/rang.jpeg";
import tesla from "../assets/cars/tasle.jpeg";
import bmw from "../assets/cars/bmw.jpeg";
function Home() {
    const navigate = useNavigate();
    const [carType, setCarType] = useState("SUV");
    const [pickupDate, setPickupDate] = useState("");
const [returnDate, setReturnDate] = useState("");
    return (
        <div>
            <section className="h-[450px] bg-cover bg-center flex items-center justify-center"
                style={{
                    backgroundImage: `linear-gradient(to bottom, rgba(255,255,255,0.35), rgba(255,255,255,0.55) 50%, white 100%), url(${hero})`
                }}
            >

                <h1 className="text-4xl font-bold text-slate-900">
                    Your Road Starts Here.
                </h1>
            </section>
            <div className="relative -mt-16 mx-auto max-w-5xl bg-white rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                <div>
                    <label>Pick-up Date</label>
                                 <input
                                type="date"
                                     value={pickupDate}
                               onChange={(e) => setPickupDate(e.target.value)}
                              className="border rounded-lg p-3 w-full"
                                     />
                </div>
                <div>
                    <label>Return Date </label>
                                    <input
                                       type="date"
                                   value={returnDate}
                                       min={pickupDate}
                                       onChange={(e) => setReturnDate(e.target.value)}
                                   className="border rounded-lg p-3 w-full"
                                          />
                </div>
                <div>
                    <label>Car Type</label>
                  
                                  <select
                                   value={carType}
                                onChange={(e) => setCarType(e.target.value)}
                                   className="border rounded-lg p-3 w-full">
                        <option>SUV</option>
                        <option>Sedan</option>
                        <option>Electric</option>
                          </select>
                </div>
                <button
                               onClick={() => {
                                         if (!pickupDate || !returnDate) {
                                        alert("Please select both dates");
                                                  return;
                                                 }

                                    if (returnDate < pickupDate) {
                                    alert("Invalid return date");
                                           return;
                                          }

                                   navigate(`/cars?category=${carType}&pickup=${pickupDate}&return=${returnDate}`);
                                    }}
                    className="bg-amber-400 text-slate-900 rounded-full p-3 font-bold hover:bg-amber-500">
                    Search Cars →
                </button>
            </div>
            <section className="max-w-5xl mx-auto mt-12 px-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">
                        Popular Cars
                    </h2>

                    <button
                        onClick={() => navigate("/cars")}
                        className="text-slate-900 font-semibold">
                        See all cars →
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="relative bg-white rounded-xl shadow-md overflow-hidden">
                        <button className="absolute top-3 right-3 bg-white rounded-full w-9 h-9 text-xl text-slate-900 shadow">
                            ♡
                        </button>
                        <img
                            src={rangeRover}
                            alt="Range Rover Velar"
                            className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-xl font-bold">
                                Range Rover Velar
                            </h3>
                            <p className="text-orange-500 font-bold">
                                $85/day
                            </p>
                            <button className="bg-slate-900 text-white px-6 py-2 rounded-full">
                                View
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <img
                            src={tesla}
                            alt="Tesla Modle Y"
                            className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-xl font-bold">
                                Tesla Model Y
                            </h3>
                            <p className="text-orange-500 font-bold">
                                $95/day
                            </p>
                            <button className="bg-slate-900 text-white px-6 py-2 rounded-full">
                                view
                            </button>

                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-md overflow-hidden">
                        <img
                            src={bmw}
                            alt="BMW 3 series"
                            className="w-full h-48 object-cover" />
                        <div className="p-4">
                            <h3 className="text-xl font-bold">
                                BMW 3 Series
                            </h3>
                            <p className="text-orange-500 font-bold">
                                $75/day
                            </p>
                            <button className="bg-slate-900 text-white px-6 py-2 rounded-full">
                                View
                            </button>
                        </div>
                    </div>
                </div>
            </section>
            <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 py-16 px-4">

                <div>
                    <h3 className="font-bold text-slate-900">
                        ⏱ Easy Booking
                    </h3>
                    <p className="text-gray-600">Book in 1 minute.</p>
                </div>

                <div>
                    <h3 className="font-bold text-slate-900">
                        ✓ Fair Prices
                    </h3>
                    <p className="text-gray-600">No hidden fees.</p>
                </div>

                <div>
                    <h3 className="font-bold text-slate-900">
                        🎧 24/7 Support
                    </h3>
                    <p className="text-gray-600">We are always here.</p>
                </div>

            </section>
        </div>
    );
}
export default Home;