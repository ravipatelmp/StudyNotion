import { useSelector } from "react-redux"

import frameImg from "../../../assets/Images/frame.png"
import LoginForm from "./LoginForm"
import SignupForm from "./SignupForm"

function Template({ title, description1, description2, image, formType }) {
  const { loading } = useSelector((state) => state.auth)

  return (
    <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
      {loading ? (
        <div className="flex items-center justify-center h-screen">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="mx-auto flex w-11/12 max-w-[1200px] flex-col-reverse justify-between gap-y-12 py-12 md:flex-row md:gap-x-12">
          
          <div className="mx-auto w-11/12 max-w-[450px] md:mx-0">
            <h1 className="text-3xl font-semibold text-white">
              {title}
            </h1>

            <p className="mt-4 text-lg">
              <span className="text-gray-400">{description1}</span>{" "}
              <span className="font-bold italic text-blue-400">
                {description2}
              </span>
            </p>

            {formType === "signup" ? <SignupForm /> : <LoginForm />}
          </div>

          <div className="relative mx-auto w-11/12 max-w-[450px] md:mx-0">
            <img src={frameImg} alt="Pattern" loading="lazy" />
            <img
              src={image}
              alt="Students"
              loading="lazy"
              className="absolute -top-4 right-4 z-10"
            />
          </div>

        </div>
      )}
    </div>
  )
}

export default Template