// Icons Import
import { FaArrowRight } from "react-icons/fa"
import { Link } from "react-router-dom"

// Image and Video Import
import Banner from "../assets/Images/banner.mp4"

// Component Imports
import Footer from "../components/common/Footer"
import CTAButton from "../components/core/HomePage/Button"
import CodeBlocks from "../components/core/HomePage/CodeBlocks"
import ExploreMore from "../components/core/HomePage/ExploreMore"
import HighlightText from "../components/core/HomePage/HighlightText"
import InstructorSection from "../components/core/HomePage/InstructorSection"
import LearningLanguageSection from "../components/core/HomePage/LearningLanguageSection"
import TimelineSection from "../components/core/HomePage/TimelineSection"

function Home() {
  return (
    <div>
      {/* Section 1 */}
      <div className="relative mx-auto flex w-11/12 max-w-maxContent flex-col items-center justify-between gap-8 text-white">
        
        <Link to={"/signup"}>
          <div className="group mx-auto mt-16 w-fit rounded-full bg-richblack-800 p-1 font-bold text-richblack-200 transition-all duration-200 hover:scale-95">
            <div className="flex items-center gap-2 rounded-full px-10 py-[5px] group-hover:bg-richblack-900">
              <p>Become an Instructor</p>
              <FaArrowRight />
            </div>
          </div>
        </Link>

        <div className="text-center text-4xl font-semibold">
          Empower Your Future with
          <HighlightText text={"Coding Skills"} />
        </div>

        <div className="w-[90%] text-center text-lg font-bold text-richblack-300">
          Learn at your own pace from anywhere with hands-on projects and expert guidance.
        </div>

        <div className="mt-8 flex gap-7">
          <CTAButton active={true} linkto={"/signup"}>
            Learn More
          </CTAButton>
          <CTAButton active={false} linkto={"/login"}>
            Book a Demo
          </CTAButton>
        </div>

        <div className="mx-3 my-7">
          <video muted loop autoPlay>
            <source src={Banner} type="video/mp4" />
          </video>
        </div>

        <CodeBlocks
          position={"lg:flex-row"}
          heading={
            <div className="text-4xl font-semibold">
              Unlock your <HighlightText text={"coding potential"} />
            </div>
          }
          subheading={"Learn from industry experts."}
          ctabtn1={{ btnText: "Try it Yourself", link: "/signup", active: true }}
          ctabtn2={{ btnText: "Learn More", link: "/signup", active: false }}
          codeColor={"text-yellow-25"}
          codeblock={`<h1>Hello World</h1>`}
          backgroundGradient={<div className="codeblock1 absolute"></div>}
        />

        <CodeBlocks
          position={"lg:flex-row-reverse"}
          heading={
            <div className="text-4xl font-semibold">
              Start <HighlightText text={"coding now"} />
            </div>
          }
          subheading={"Write real code from day one."}
          ctabtn1={{ btnText: "Continue", link: "/signup", active: true }}
          ctabtn2={{ btnText: "Learn More", link: "/signup", active: false }}
          codeColor={"text-white"}
          codeblock={`console.log("Hello")`}
          backgroundGradient={<div className="codeblock2 absolute"></div>}
        />

        <ExploreMore />
      </div>

      {/* Section 2 */}
      <div className="bg-pure-greys-5 text-richblack-700">
        <div className="mx-auto w-11/12 max-w-maxContent">
          <TimelineSection />
          <LearningLanguageSection />
        </div>
      </div>

      {/* Section 3 */}
      <div className="mx-auto my-20 w-11/12 max-w-maxContent text-white">
        <InstructorSection />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default Home