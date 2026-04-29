import { useState } from "react"
import { toast } from "react-hot-toast"
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"

import { sendOtp } from "../../../services/operations/authAPI"
import { setSignupData } from "../../../slices/authSlice"
import { ACCOUNT_TYPE } from "../../../utils/constants"
import Tab from "../../common/Tab"

function SignupForm() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // Account Type
  const [accountType, setAccountType] = useState(ACCOUNT_TYPE.STUDENT)

  // Form Data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  // Password visibility
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const { firstName, lastName, email, password, confirmPassword } = formData

  // Handle input change
  const handleOnChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  // Handle submit
  const handleOnSubmit = (e) => {
    e.preventDefault()

    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      toast.error("All fields are required")
      return
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match")
      return
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters")
      return
    }

    const signupData = {
      ...formData,
      accountType,
    }

    // Save data in redux
    dispatch(setSignupData(signupData))

    // Send OTP (IMPORTANT: object format)
    dispatch(sendOtp(email, navigate))   // ✅ correct
    // dispatch(sendOtp({ email, navigate }))
  }

  // Tabs data
  const tabData = [
    { id: 1, tabName: "Student", type: ACCOUNT_TYPE.STUDENT },
    { id: 2, tabName: "Instructor", type: ACCOUNT_TYPE.INSTRUCTOR },
  ]

  return (
    <div>
      {/* Tabs */}
      <Tab tabData={tabData} field={accountType} setField={setAccountType} />

      {/* Form */}
      <form onSubmit={handleOnSubmit} className="flex flex-col gap-4 mt-4">

        {/* Name Fields */}
        <div className="flex gap-4">
          <label className="w-full">
            <p className="text-sm text-white mb-1">
              First Name <sup className="text-pink-400">*</sup>
            </p>
            <input
              required
              type="text"
              name="firstName"
              value={firstName}
              onChange={handleOnChange}
              placeholder="Enter first name"
              className="w-full rounded-lg bg-gray-800 p-3 text-white"
            />
          </label>

          <label className="w-full">
            <p className="text-sm text-white mb-1">
              Last Name <sup className="text-pink-400">*</sup>
            </p>
            <input
              required
              type="text"
              name="lastName"
              value={lastName}
              onChange={handleOnChange}
              placeholder="Enter last name"
              className="w-full rounded-lg bg-gray-800 p-3 text-white"
            />
          </label>
        </div>

        {/* Email */}
        <label>
          <p className="text-sm text-white mb-1">
            Email Address <sup className="text-pink-400">*</sup>
          </p>
          <input
            required
            type="email"
            name="email"
            value={email}
            onChange={handleOnChange}
            placeholder="Enter email address"
            className="w-full rounded-lg bg-gray-800 p-3 text-white"
          />
        </label>

        {/* Password Fields */}
        <div className="flex gap-4">
          <label className="relative w-full">
            <p className="text-sm text-white mb-1">
              Create Password <sup className="text-pink-400">*</sup>
            </p>
            <input
              required
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              onChange={handleOnChange}
              placeholder="Enter password"
              className="w-full rounded-lg bg-gray-800 p-3 pr-10 text-white"
            />
            <span
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-9 cursor-pointer"
            >
              {showPassword ? (
                <AiOutlineEyeInvisible size={22} />
              ) : (
                <AiOutlineEye size={22} />
              )}
            </span>
          </label>

          <label className="relative w-full">
            <p className="text-sm text-white mb-1">
              Confirm Password <sup className="text-pink-400">*</sup>
            </p>
            <input
              required
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={confirmPassword}
              onChange={handleOnChange}
              placeholder="Confirm password"
              className="w-full rounded-lg bg-gray-800 p-3 pr-10 text-white"
            />
            <span
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-3 top-9 cursor-pointer"
            >
              {showConfirmPassword ? (
                <AiOutlineEyeInvisible size={22} />
              ) : (
                <AiOutlineEye size={22} />
              )}
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-6 rounded-lg bg-yellow-400 py-2 px-4 font-semibold text-black hover:bg-yellow-300 transition"
        >
          Create Account
        </button>

      </form>
    </div>
  )
}

export default SignupForm