import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

function ContactUs() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    console.log({ name, email, message });

    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#fbf9f5] text-[#1b1c1a] py-14">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#0f2a44]">
            We're Here to help.
          </h1>
          <p className="text-gray-600 mt-3">
            Send us a message and we will reply soon.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10">
          <div className="flex-1 bg-white rounded-2xl p-8 shadow-sm">
            <form onSubmit={handleSubmit}>
              <label className="block mb-2 font-medium">Name</label>

              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-[#f5f3ef] rounded-xl  p-3 outline-none mb-5"
              ></input>

              <label className="block mb-2 font-medium">Email</label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#f5f3ef] rounded-xl p-3 outline-none mb-5"
              />
              <label className="block mb-2 font-medium">Message</label>
              <textarea
                placeholder="Write your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                className="w-full h-36 bg-[#f5f3ef] rounded-xl p-3 outline-none resize-none mb-5"
              />
              <button
                type="submit"
                className="w-full bg-[#f59e0b] hover:bg-[#d97706] text-white font-semibold p-4 rounded-xl"
              >
                {submitted ? "Message Sent" : "Send Message →"}{" "}
              </button>
            </form>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-10">
            <div className="flex items-center gap-4">
              <div className="bg-[#fef3c7] p-3 rounded-xl">
                <Phone size={24} className="text-[#d97706]" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-500">Phone</h3>
                <p className="text-xl font-semibold">+970 59 123 4567</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#fef3c7] p-3 rounded-xl">
                <Mail size={24} className="text-[#d97706]" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-500">Email</h3>
                <p className="text-xl font-semibold">hello@gonablus.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#fef3c7] p-3 rounded-xl">
                <MapPin size={24} className="text-[#d97706]" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-500">Location</h3>
                <p className="text-xl font-semibold">Rafidia Street, Nablus</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ContactUs;
