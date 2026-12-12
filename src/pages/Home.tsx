import hero from "../assets/hero.png";
import rangeRover from "../assets/range-rover.png";
import tesla from "../assets/tesla.png";
import bmw from "../assets/bmw.png";
function Home(){
    return(
    <div>
        <section className="h-[450px] bg-cover bg-center flex items-center justify-center"
       style={{
    backgroundImage: `linear-gradient(to bottom, transparent 50%, white 100%), url(${hero})`
}}
        >

            <h1 className="text-4xl font-bold text-white">
                Your Road starts Here
            </h1>
        </section>
        <div className="relative -mt-16 mx-auto max-w-5xl bg-white rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
           <div>
            <label>Pick-up Date</label>
            <input type="date" className="border rounded-lg p-3 w-full"/>
           </div>
           <div>
            <label>Return Date </label>
            <input type="date" className="border rounded-lg p-3 w-full"/>
           </div>
           <div>
            <label>Car Type</label>
            <select className="border rounded-lg p-3 w-full">
                <option>SUV</option>
                <option>Sedan</option>
                <option>Electric</option>
            </select>
           </div>
           <button className="bg-orange-500 text-white rounded-lg p-3 font-bold hover:bg-orange-600">
            Search Cars
           </button>
        </div>
        <section className="max-w-5xl mx-auto mt-12 px-4">
            <h2 className="text-2xl font-bold mb-6">
                Popular Cars
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-md overflow-hidden"> 
                <img 
                src={rangeRover}
                alt="Range Rover Velar"
                className="w-full h-48 object-cover"/>
                <div className="p-4">
                    <h3 className="text-xl font-bold">
                        Range Rover Velar
                    </h3>
                    <p className="text-orange-500 font-bold">
                        $85/day
                    </p>
                    <button className="bg-orange-500 text-white px-6 py-2 rounded-lg">
                        View
                    </button>
                </div>
            </div>
        
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <img 
                src={tesla}
                alt="Tesla Modle Y"
                className="w-full h-48 object-cover"/>
                <div className="p-4">
                    <h3 className="text-xl font-bold">
                        Tesla Model Y
                    </h3>
                    <p className="text-orange-500 font-bold">
                        $95/day
                    </p>
                    <button className="bg-orange-500 text-white px-6 py-2 rounded-lg">
                        View
                    </button>

                </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <img 
                src={bmw}
                alt="BMW 3 series"
                className="w-full h-48 object-cover"/>
                <div className="p-4">
                    <h3 className="text-xl font-bold">
                    BMW 3 Series
                    </h3>
                    <p className="text-orange-500 font-bold">
                        $75/day
                    </p>
                    <button className="bg-orange-500 text-white px-6 py-2 rounded-lg">
                        View
                    </button>
                 </div>
                </div>
                </div>
        </section>
    </div>
    );
}
export default Home;