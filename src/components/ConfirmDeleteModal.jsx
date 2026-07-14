import React from 'react'

// generic confirm modal, used before deleting blog or category
const ConfirmDeleteModal = ({ show, onConfirm, onCancel, message }) => {
  if (!show) return null

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h3>Are you sure?</h3>
        <p>{message || 'This action cannot be undone.'}</p>
        <div className="modal-actions">
          <button className="btn btn-danger" onClick={onConfirm}>Yes, Delete</button>
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDeleteModal
