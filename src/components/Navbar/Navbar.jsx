import logo from '../../assets/coffee_logo-LVukLjVz.png'
import { FaCoffee } from "react-icons/fa";
const menus = [
  {
    id:1,
    name:"Home",
    link:"/#"
  },
   {
    id:2,
    name:"Services",
    link:"/#Services"
  },{
    id:3,
    name:"About",
    link:"/#About"
  },]


const Navbar = () => {
  return (
    <div className="bg-gradient-to-r from-secondary to-brandDark text-white">
      <div className="container py-2">
        <div className="flex justify-between items-center gap-4">

          {/* logo section */}
          <div data-aos="fade-down" data-aos-onse="true">
            <a
              href="#"
              className="font-cursive font-bold text-2xl sm:text-3xl flex items-center gap-2 tracking-wider"
            >
              <img src={logo} alt="logo" className="w-14" />

              Coffee Cafe
            </a>
          </div>

          {/* links section */}
          <div className="flex justify-between items-center gap-4  " data-aos="fade-down" data-aos-onse="true" data-aos-delay="300">
            <ul className="hidden sm:block sm:flex items-center gap-4">
              {
              menus.map((data,index)=>(
                <li key={index} >
                  <a href={data.link} className="inline-block text-xl py-4 px-4 text-white/70 hover:text-white duration-200">
                    {data.name}
                  </a>
                </li>

              ))
              
              }
            </ul>
            <button className="bg-primary/70 rounded-full px-4 py-2 hover:scale-105 duration-200 flex gap-3 items-center">Oreder <FaCoffee className="text-xl cursor-pointer" />  </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Navbar