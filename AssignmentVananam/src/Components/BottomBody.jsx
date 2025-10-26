import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Team Images
import user1 from "../assets/user-cover-1.png";
import user2 from "../assets/user-cover-2.png";
import user3 from "../assets/user-cover-3.png";
import user4 from "../assets/user-cover-4.png";

// Social Icons
import facebookIcon from "../assets/facebook.svg";
import instagramIcon from "../assets/instagram.svg";
import twitterIcon from "../assets/twitter.svg";

const teamMembers = [
  { name: "Julian Jameson", profession: "Teacher", img: user1, socials: [facebookIcon, instagramIcon, twitterIcon] },
  { name: "Alexandra Smith", profession: "Instructor", img: user2, socials: [facebookIcon, instagramIcon, twitterIcon] },
  { name: "Michael Johnson", profession: "Professor", img: user3, socials: [facebookIcon, instagramIcon, twitterIcon] },
  { name: "Sarah Williams", profession: "Mentor", img: user4, socials: [facebookIcon, instagramIcon, twitterIcon] },
];

// Custom Arrow Components
function NextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="absolute top-1/2 right-0 transform -translate-y-1/2 z-10 cursor-pointer text-2xl text-gray-800 hover:text-blue-600"
      onClick={onClick}
    >
      &#9654;
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="absolute top-1/2 left-0 transform -translate-y-1/2 z-10 cursor-pointer text-2xl text-gray-800 hover:text-blue-600"
      onClick={onClick}
    >
      &#9664;
    </div>
  );
}

function SimpleComponent4() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="w-4/5 mx-auto mt-20 relative">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-green-500 font-semibold text-lg uppercase mb-2">Team</p>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Get Quality Education
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Problems trying to resolve the conflict between the two major realms of Classical physics: Newtonian mechanics
        </p>
      </div>

      {/* Slider */}
      <Slider {...settings}>
        {teamMembers.map((member, index) => (
          <div key={index} className="p-4">
            <div className="bg-white rounded-lg shadow-md overflow-hidden text-center hover:shadow-xl transition duration-300">
              <img
                src={member.img}
                alt={member.name}
                className="w-full h-64 md:h-72 lg:h-80 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <p className="font-semibold text-gray-800">{member.name}</p>
                <p className="text-gray-500 mb-4">{member.profession}</p>
                <div className="flex justify-center gap-2 mb-4">
                  {member.socials.map((icon, idx) => (
                    <a key={idx} href="#" className="cursor-pointer">
                      <img src={icon} alt="social" className="w-6 h-6" />
                    </a>
                  ))}
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer">
                  Read More
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default SimpleComponent4;
