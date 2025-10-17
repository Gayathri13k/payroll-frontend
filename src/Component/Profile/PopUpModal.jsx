import React from "react";
import "./PopUpModal.css";
import { RxCross2 } from "react-icons/rx";

const PopUpModal = ({ show, onClose, children, closeicon, module }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="modal-overlayn " onClick={onClose}>
      <div
        className={`modal-contentn  ${
          module == "profile"
            ? "bg-gray-200 w-[20vw] "
            : "p-[1.5vw] bg-white w-[25vw]"
        } `}
        // style={modalStyle}

        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

export default PopUpModal;
