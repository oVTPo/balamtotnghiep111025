import React from "react";
import { Link } from 'react-router-dom'

import HeartFloatingComponent from '../components/HeartFloatingComponent'
import Sound from '../components/Sound'


import curve from '../assets/images/curve.png'
import note from '../assets/images/note.png'
import logo from '../assets/images/logo.png'
import casset from '../assets/images/casset.png'
import lam from '../assets/images/lam.png'

import lam1 from '../assets/images/balam/lam1.JPG'
import lam2 from '../assets/images/balam/lam2.JPG'
import lam3 from '../assets/images/balam/lam3.JPG'
import lam4 from '../assets/images/balam/lam4.JPG'
import lam5 from '../assets/images/balam/lam5.JPG'
import lam6 from '../assets/images/balam/lam6.JPG'
import lam7 from '../assets/images/balam/lam7.JPG'
import lam8 from '../assets/images/balam/lam8.JPG'
import lam9 from '../assets/images/balam/lam9.JPG'
import lammain from '../assets/images/balam/lammain.png'
const MainPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center sm:py-24 bg-main">
      <div className="flex flex-col items-center justify-center z-10">
        <img 
            src={logo} 
            alt="decor" 
            className="object-contain w-3/4 sm:w-1/2 mt-24 sm:mb-24"
        />
        <div className="flex-none sm:flex sm:justify-center items-center w-full sm:px-96 mb-24">
          <div className="flex sm:w-1/4 justify-center">
            <img 
                src={lammain} 
                alt="decor" 
                className="object-contain w-10/12 items-center z-10"
            />
          </div>
          <div className="bg-cream mx-4 sm:mx-0 text-blue px-4 py-8 rounded-md sm:w-3/4">
            <h1 className="text-4xl mb-12">Bà Lam là ai vậy ta?</h1>
            <p className="text-lg text-gray-700">Là một sinh vật được sinh ra trong thế giới đầy rẫy mùi tư bản này, tình yêu với tiền là vô cùng to lớn và có thể nói rằng là siu to khổng lồ nhưng đó phải là đồng tiền mà bà dà này phải tự mình làm  ra thì mới yêu được :v bạn không thể nào quăng miếng được, gặp miếng là bật mode né tránh miếng mồi :))) Với cái nết "thần kì", sẵn sàng làm combat với mọi đối tượng khiến bà dà này bị tổn thương vì vậy quánh giá cá tính mạnh mẽ. Mang vẻ ngoài siêu đáng yêu, dễ thương, "cưng dễ sợ" xứng đáng được yêu thương và chiều chuộng🦭</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center bg-cream py-12 sm:py-64">
          <h1 className="mb-2 sm:mb-8 text-blue text-3xl sm:text-6xl">Thư viện "người xinh"</h1>
          <p className="mb-4 text-lg sm:text-4xl text-main">Bấm nút dưới này để nghe âm thanh á nhe😇</p>
        <div className="relative flex justify-center items-center">
          {/* Hình cassette */}
          <img src={casset} className="w-2/3 sm:w-1/3 relative z-0" alt="" />

          {/* Nút Play nổi chính giữa cassette */}
          <div className="absolute h-12 sm:top-1/2 sm:left-1/2 transform sm:-translate-x-1/2 sm:translate-y-28 z-20">
            <Sound />
          </div>
        </div>
          <div className="mt-8 sm:mt-24 w-full px-12 sm:px-72 grid grid-cols-4 gap-2 sm:gap-4">
            <div className="">
              <img src={lam3} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
            <div className="col-span-3">
              <img src={lam2} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
            <div className="col-span-2">
              <img src={lam1} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
            <div className=" col-span-2">
              <img src={lam4} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
            <div className="row-span-2">
              <img src={lam5} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
            <div className="col-span-2">
              <img src={lam6} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
            <div>
              <img src={lam7} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
            <div>
              <img src={lam8} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
            <div className="col-span-2">
              <img src={lam9} alt="" className="w-full h-full object-cover shadow rounded-md sm:rounded-2xl" />
            </div>
          </div>    
        </div>

        <h1 className="mb-2 sm:mb-8 text-blue text-3xl sm:text-6xl mt-12 sm:mt-24">Đôi lời từ anh "Khủng Long"</h1>
          <p className="mb-4 text-lg sm:text-4xl text-cream">Anh công an dễ thương và đang tương tư</p>
        {/* bức thư */}
        <img 
            src={note} 
            alt="decor" 
            className="object-contain w-10/12 items-center z-10 mt-12 sm:mt-24"
        />
              {/* Vòng tròn nhấn nằm sát dưới màn hình */}
                      <div className="flex justify-center items-center bg-yellow text-blue px-4 text-xs sm:px-8 sm:py-2 sm:text-lg rounded-full mt-24">
          <p>
            Kỷ niệm mừng ngày tốt nghiệp của bà dà 11.10.2025
          </p>
        </div>
      <div className="flex items-center justify-center w-full z-1 mb-8 sm:mb-24">

        <Link
          to="/"
          className="relative flex items-center justify-center rounded-full w-48 h-48 border-4 border-transparent hover:scale-105 transition-transform duration-300"
        >
          {/* Vòng chữ */}
          <div className="absolute inset-0 flex items-center justify-center animate-spin-slow">
            <svg viewBox="0 0 200 200" className="w-48 h-48">
              <defs>
                <path
                  id="circlePath"
                  d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0"
                />
              </defs>
              <text fontSize="16" fontFamily="UTM-Cookies">
                <textPath
                  href="#circlePath"
                  startOffset="0%"
                  textLength="470"
                  lengthAdjust="spacingAndGlyphs"
                >
                  {/* Cụm chữ 1 màu */}
                  <tspan fill="#fff"> BẤM VÀO </tspan>

                  {/* Cụm chữ 2 màu */}
                  <tspan fill="#2659C4">ĐÂY NÈ </tspan>

                  {/* Cụm chữ 3 màu */}
                  <tspan fill="#FFD940">BÀ DÀ • </tspan>

                  {/* Lặp lại */}
                  <tspan fill="#fff"> BẤM VÀO </tspan>
                  <tspan fill="#2659C4">ĐÂY NÈ </tspan>
                  <tspan fill="#FFD940">BÀ DÀ • </tspan>
                </textPath>
              </text>
            </svg>
          </div>
          {/* Mặt trời cười */}
          <div className="absolute flex flex-col items-center justify-center">
            <img 
                src={lam} 
                alt="decor" 
                className="object-contain w-2/3"
            />
          </div>
        </Link>
      </div>
      </div>
      
       <div className='absolute z-0 -rotate-12 sm:bottom-96 sm:right-96 sm:w-72 w-48 bottom-32 right-0 '>
              <img 
                src={curve} 
                alt="decor" 
                className="object-contain w-3/4"
              />
            </div>
            <div className='absolute z-0 -rotate-45 sm:top-96 sm:left-96 sm:w-72 w-24 top-12 left-8'>
              <img 
                src={curve} 
                alt="decor" 
                className="object-contain w-3/4"
              />
            </div>
        <HeartFloatingComponent className='z-10'/>
    </div>
  );
};

export default MainPage;
