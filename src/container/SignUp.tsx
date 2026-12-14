import AuthImage from "../component/AuthImage";
import carSignUp from "../src/assets/carSignUp.png";

function SignUp() {
  return (
    <div className="min-h-screen bg-[#fbf9f5] flex item-center justify-center p-6">
      <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8">
        <div className="fle-1">
          <AuthImage
            imageSrc={carSignUp}
            altText="Car on the road"
            title="Your Road Starts Here."
          />
        </div>

        <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-black/5 flex-1 flex flex-col justify-center">
          <h1 className="dont-bold text-3xl text-[#0f2a44]">
            Create Your Account
          </h1>
          <p className="text-gray-500 mt-2 mb-8">It only takes a minute.</p>
          <form className="flex flex-col">
            <label htmlFor=""></label>
          </form>
        </div>
      </div>
    </div>
  );
}
