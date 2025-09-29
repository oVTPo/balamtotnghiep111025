import { Link } from 'react-router-dom'

import lam from '../assets/images/lam.png'
import logo from '../assets/images/logo.png'
import curve from '../assets/images/curve.png'

function StartPage() {
  return (
    <div className="relative min-h-screen bg-main text-cream font-myfont flex flex-col items-center justify-center">
        <div>
          <h1 className='mt-2 text-blue text-xl'>Made by @vtphac</h1>
        </div>
      <div className="relative min-h-screen text-cream font-myfont flex items-center justify-center z-10">
        <img 
            src={logo} 
            alt="decor" 
            className="object-contain w-3/4"
        />
      </div>
      {/* Vòng tròn nhấn nằm sát dưới màn hình */}
      <div className="absolute bottom-8 flex items-center justify-center w-full z-10">

        <Link
          to="/minigame"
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
      <div className='absolute z-0 -rotate-12 sm:bottom-96 sm:right-96 sm:w-72 w-48 bottom-96 right-0 '>
        <img 
          src={curve} 
          alt="decor" 
          className="object-contain w-3/4"
        />
      </div>
      <div className='absolute z-0 -rotate-45 sm:top-96 sm:left-96 sm:w-72 w-24 top-96 left-8'>
        <img 
          src={curve} 
          alt="decor" 
          className="object-contain w-3/4"
        />
      </div>
    </div>
  )
}

export default StartPage
