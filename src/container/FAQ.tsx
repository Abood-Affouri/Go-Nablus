import { useState } from "react";
function FAQ() {
    const [activeCategory, setActiveCategory] = useState("All Questions");

            const categories = [
              "All Questions",
                 "Requirements",
                    "Payments",
                    "Pick-up & Safety"
        ];
        const questions = [
    {
        id: 1,
        category: "Requirements",
        question: "What documents do I need to rent a car?",
        answer: "A valid driver's license, an ID card or passport, and a valid payment card."
    },
    {
        id: 2,
        category: "Payments",
        question: "How does the payment and security deposit work?",
        answer: "Payment and deposit details depend on your booking."
    },
    {
        id: 3,
        category: "Payments",
        question: "What is the cancellation policy?",
        answer: "Please check the cancellation terms of your booking."
    },
    {
        id: 4,
        category: "Requirements",
        question: "What are the driver age requirements?",
        answer: "Age requirements depend on the selected vehicle."
    },
    {
        id: 5,
        category: "Pick-up & Safety",
        question: "Where and how do I pick up the car?",
        answer: "Pick-up details are provided with your booking confirmation."
    },
    {
        id: 6,
        category: "Pick-up & Safety",
        question: "Is 24/7 roadside assistance included?",
        answer: "Please contact our support team for assistance details."
    }
];
const [openQuestion, setOpenQuestion] = useState<number | null>(1);

const filteredQuestions = questions.filter(
    (item) =>
        activeCategory === "All Questions" ||
        item.category === activeCategory
);
    return(
        <div className="bg-stone-50 min-h-screen py-12 px-4">
            <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
                <span className="bg-stone-200 rounded-full px-4 py-2 text-xs font-bold">
                    🟡 CLEAR & TRANSPARENT
                </span>
                <h1 className="text-4xl font-bold text slate-900 mt-5">
                    Got Questions?
                </h1>
                <p className="text-gray-600 mt-4">
                    Everything you need to know about renting with Go Nablus.
                </p>
                <div className="flex flex-wrap justify-center gap-3 mt-8">
                    {categories.map ((category)=> (
                        <button
                        key={category}
                        onClick={()=> setActiveCategory(category)}
                        className={`px-5 py-2 rounded-full text-sm font-medium ${
                                      activeCategory === category
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-900 hover:bg-stone-200"
                    }`}
        >
                  {category}
                          </button>
                      ))}
                </div>

            </div>
            <div className="space-y-4">
    {filteredQuestions.map((item) => (
        <div
            key={item.id}
            className="bg-white rounded-xl p-5 shadow-sm"
        >
            <button
                onClick={() =>
                    setOpenQuestion(
                        openQuestion === item.id ? null : item.id
                    )
                }
                className="flex items-center justify-between gap-4 w-full text-left"
            >
                <div className="flex items-center gap-4">
                    <span className="bg-stone-100 rounded-full p-2 text-sm">
                        {String(item.id).padStart(2, "0")}
                    </span>

                    <span className="font-bold text-slate-900">
                        {item.question}
                    </span>
                </div>

                <span className="bg-stone-100 rounded-full px-3 py-1">
                    {openQuestion === item.id ? "⌃" : "⌄"}
                </span>
            </button>

            {openQuestion === item.id && (
                <div className="bg-stone-100 rounded-lg p-4 mt-4 text-gray-700 leading-relaxed">
                    {item.answer}
                                  </div>
                         )}
                        </div>
                 ))}
                 </div>
                 <div className="mt-10 bg-white rounded-xl p-6 shadow-sm border-l-4 border-amber-400 flex flex-wrap items-center justify-between gap-4">

    <div className="flex items-center gap-4">
        <span className="bg-stone-100 rounded-full p-3 text-2xl">
            🎧
        </span>

        <div>
            <h2 className="text-xl font-bold text-slate-900">
                Still need help?
            </h2>

            <p className="text-gray-600">
                Our support team is available 24/7.
            </p>
        </div>
    </div>

    <a
        href="/contact-us"
        className="bg-amber-400 text-slate-900 px-6 py-3 rounded-full font-bold hover:bg-amber-500"
    >
        Contact Us →
    </a>

</div>
            </div>
            {/* <footer className="bg-slate-900 text-white mt-12 -mx-4 -mb-12 px-6 py-6">
    <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">

        <div>
            <span className="text-amber-400 font-bold">
                Go Nablus
            </span>

            <span className="text-gray-400 text-sm ml-3">
                © 2026 Go Nablus. All rights reserved.
            </span>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-gray-300">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <a href="/cars">Car Fleet</a>
            <a href="/contact-us">Support</a>
        </div>

    </div>
</footer> */}
        </div>
    );
}


export default FAQ;