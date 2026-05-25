import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa"
import BgFooter from "../../assets/coffee-footer-68P4qxM0.jpg"
const backgFooterstyle={
    backgroundImage:`url(${BgFooter})`,
    backgroundColor:"#270c03",
    backgroundPosition:"center",
    backgroundRepeat:"no-repeat",
    backgroundSize:"cover",
    height:"100%",
    width:"100%"
}
const Footer = () => {
  return (
    <div className=" text-white" style={backgFooterstyle}>
      <div className="min-h-[400px] bg-black/40 p-9">
        <div className="container ">
        <div className=" grid grid-cols-1 sm:grid-cols-4 items-center justify-center gap-4">
            <div>
            <ul className="space-y-4">
                <li className="font-bold mb-5 text-3xl font-cursive">
                Coffee Cafe
                </li>
                <li>
                    Crafted Coffee, Cozy – Your Perfect Espresso 

                </li>
                <li>
                    Visit our YouTube Channel
                </li>
            </ul>
            </div>
            <div>
                 <ul className="space-y-4">
                <li className="font-bold mb-5 text-xl">
                Footer Links
                </li>
                <li>
                  Home
                </li>
                <li>
                    About
                </li>
                <li>
                    Contact
                </li>
               
            </ul>
            </div>
             <div>
                 <ul className="space-y-4">
                <li className="font-bold mb-5 text-xl">
                Footer Links
                </li>
                <li>
                  Home
                </li>
                <li>
                    About
                </li>
                <li>
                    Contact
                </li>
              
            </ul>
            </div>
            <div>
                 <ul className="space-y-4">
                <li className="font-bold mb-5 text-xl">
                Address
                </li>
                <li>
                   Noida, India
                </li>
                <li>
                    +91 1234567890
                </li>
                <li className="flex justify-content-end gap-3 text-3xl align-center">
                   <FaFacebook/>
                    <FaLinkedin/>
                   <FaInstagram/>

                </li>
            </ul>
            </div>
        </div>
      </div>
      </div>
    </div>
  )
}



export default Footer
