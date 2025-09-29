// src/HomePage.jsx
import { Link } from 'react-router-dom'
import logo from '../assets/images/Minigame.png'
import GamePuzzle from '../components/GamePuzzle';
import GraduationComponent from '../components/GraduationComponent'

export default function MiniGame() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-main text-white">
        <img 
            src={logo} 
            alt="decor" 
            className="object-contain w-2/3 sm:w-1/6 transform translate-x-8 pb-6"
        />
        <div className='rounded-lg px-4 py-2 bg-pink-300 text-cream w-10/12 sm:w-1/4'>
            <p>Bà hãy ghép đúng tấm hình của bà đi rùi tui sẽ nói cái này cho bà nghe nè :)) Này không phải test IQ bà gì đâu nhé :v</p>
        </div>
        <div className="items-center justify-center">
          <GamePuzzle />
        </div>
        <GraduationComponent/>
    </div>
  )
}
