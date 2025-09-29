import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { pieces as initialPieces } from '../components/pieces';

import { useNavigate } from "react-router-dom";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRotateRight, faArrowRight} from '@fortawesome/free-solid-svg-icons'


import FireworksBackground from '../components/FireworksBackground'

const GamePuzzle = () => {
  const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

  const [pieces, setPieces] = useState(shuffleArray(initialPieces));
  const [slots, setSlots] = useState(Array(initialPieces.length).fill(null));
  const [showModal, setShowModal] = useState(false); // 🆕 state popup

  // reset lại puzzle
  const handleReset = () => {
    setPieces(shuffleArray(initialPieces));
    setSlots(Array(initialPieces.length).fill(null));
    setShowModal(false); // tắt popup khi chơi lại
  };

  const onDragEnd = (result) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;

    // Kéo từ pieces -> slot
    if (source.droppableId === 'pieces' && destination.droppableId.startsWith('slot')) {
      const slotIndex = parseInt(destination.droppableId.split('-')[1]);
      const piece = pieces.find((p) => p.id === draggableId);
      if (!slots[slotIndex]) {
        const newSlots = [...slots];
        newSlots[slotIndex] = piece;
        setSlots(newSlots);
        setPieces(pieces.filter((p) => p.id !== draggableId));
      }
    }

    // Kéo từ slot -> pieces
    if (source.droppableId.startsWith('slot') && destination.droppableId === 'pieces') {
      const slotIndex = parseInt(source.droppableId.split('-')[1]);
      const piece = slots[slotIndex];
      const newSlots = [...slots];
      newSlots[slotIndex] = null;
      setSlots(newSlots);
      setPieces([...pieces, piece]);
    }

    // Kéo từ slot -> slot
    if (source.droppableId.startsWith('slot') && destination.droppableId.startsWith('slot')) {
      const fromIndex = parseInt(source.droppableId.split('-')[1]);
      const toIndex = parseInt(destination.droppableId.split('-')[1]);

      const fromPiece = slots[fromIndex];
      const toPiece = slots[toIndex];

      const newSlots = [...slots];
      newSlots[toIndex] = fromPiece;
      newSlots[fromIndex] = toPiece;
      setSlots(newSlots);
    }
  };

  const isWin = slots.every(
    (slot, index) => slot && slot.id === initialPieces[index].id
  );

  // 🆕 Khi isWin true → mở popup
  useEffect(() => {
    if (isWin) setShowModal(true);
  }, [isWin]);

  const navigate = useNavigate();

  return (
    <div className="p-6 relative">
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex flex-col items-center justify-center">
          {/* puzzle grid */}
          <div className="grid grid-cols-3 gap-1 w-[392px]">
            {slots.map((slot, index) => (
              <Droppable droppableId={`slot-${index}`} key={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className="w-32 h-32 bg-pink-600 bg-opacity-50 rounded flex items-center justify-center"
                  >
                    {slot && (
                      <Draggable draggableId={slot.id} index={0}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="w-32 h-32 rounded overflow-hidden"
                          >
                            {slot.src ? (
                              <img src={slot.src} alt="" className="w-full h-full object-cover" />
                            ) : (
                              <div className={`w-full h-full ${slot.color}`}></div>
                            )}
                          </div>
                        )}
                      </Draggable>
                    )}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            ))}
          </div>

          {/* danh sách pieces dưới */}
          <Droppable droppableId="pieces">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="flex flex-wrap gap-1 w-full pt-4"
              >
                {pieces.map((piece, index) => (
                  <Draggable key={piece.id} draggableId={piece.id} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="w-16 h-16 rounded overflow-hidden"
                      >
                        {piece.src ? (
                          <img src={piece.src} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className={`w-full h-full ${piece.color}`}></div>
                        )}
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </div>

        {/* nút reset */}
        <div className="inset-0 flex items-center justify-center mt-4">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-white text-main text-xl rounded-2xl hover:bg-blue-600 flex items-center gap-2"
          >
            <FontAwesomeIcon icon={faRotateRight} className="text-lg" />
            Chơi lại
          </button>
        </div>
      </DragDropContext>

      {/* 🆕 Modal popup */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <p className="text-main font-bold text-4xl mb-4">Giỏi quá ta ơi🥰🎉</p>
            <p className='text-neutral-700 text-xl'>Bà đã ghép được hình người xinh đẹp nhất trần đời rồi nè kkk❤️</p>
            <button
                onClick={() => navigate("/trang-chinh")} // đường dẫn bạn muốn tới
                className="px-4 py-2 bg-main text-white rounded-2xl hover:bg-blue-600 mt-4"
            >
              Tiếp tục
                <FontAwesomeIcon icon={faArrowRight} className="text-lg" />
            </button>
             <FireworksBackground /> 
          </div>
        </div>
      )}
    </div>
  );
};

export default GamePuzzle;
