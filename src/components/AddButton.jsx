import '../styles/AddButton.css'

export default function AddButton ({ isEditing, onClick }) {
  return (
    <button
      className={isEditing ? "add-btn" : "display-none" }
      type="button"
      onClick={onClick}
    >
      Add
    </button>
  );
}