import { Modal } from "antd";
import { useNavigate } from "react-router-dom";

export default function PendingApprovalModal({ open, onClose, resetForm }) {
  const navigate = useNavigate();


  return (
    <Modal
      open={open}
      footer={null}
      closable={true}
      onCancel={onClose}
      centered
    >
      <div className="flex flex-col items-center text-center p-6">
        <h2 className="text-xl font-semibold mb-2">Pending Approval</h2>
        <p className="text-gray-600 mb-6">
          Your request is under review. Please wait for approval.
        </p>
        <button
          onClick={onClose}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Click here to Login
        </button>
      </div>
    </Modal>
  );
}
