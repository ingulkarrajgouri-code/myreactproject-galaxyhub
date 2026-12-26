import { useState } from "react";
import { Plus, X, Users } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import TeamCard from "../components/TeamCard";
export default function Team({ members, setMembers }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const emptyForm = { name: "", role: "", email: "", image: ""};
  const [form, setForm] = useState(emptyForm);
  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (editingId !== null) {
      setMembers((previous) =>
        previous.map((member) =>
          member.id === editingId
            ? { ...form, id: editingId }
            : member
        )
      );
    } else {
      const newMember = {
        ...form,
        id: Date.now()
      };
      setMembers((previous) => [...previous, newMember]);
    }
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }
  function handleEdit(member) {
    setForm({
      name: member.name,
      role: member.role,
      email: member.email,
      image: member.image
    });
    setEditingId(member.id);
    setShowForm(true);
  }
  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this member?"
    );
    if (confirmDelete) {
      setMembers((previous) =>
        previous.filter((member) => member.id !== id)
      );
    }
  }
  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }
  return (
    <div className="page-content">
      <SectionHeader title="Our Creative Team" description="The people who bring space knowledge and discoveries closer to everyone."/>
      <div className="team-banner">
        <div>
          <Users size={32}/>
          <h2>{members.length} Team Members</h2>
        </div>
        <button
          className="primary-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}>
          <Plus size={18}/>Add Member</button>
      </div>
      {showForm && (
        <div className="form-overlay">
          <form className="member-form" onSubmit={handleSubmit}>
            <div className="form-heading">
              <div>
                <span className="eyebrow">TEAM MANAGEMENT</span>
                <h2>{editingId !== null ? "Edit Member" : "Add New Member"}</h2>
              </div>
              <button type="button" onClick={closeForm}><X/></button>
            </div>
            <label>Full Name</label>
            <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter full name" required/>
            <label>Role / Designation</label>
            <input type="text" name="role" value={form.role} onChange={handleChange} placeholder="e.g. Astronomy Researcher" required/>
            <label>Email Address</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter email address" required/>
            <label>Profile Image URL</label>
            <input type="url" name="image" value={form.image} onChange={handleChange} placeholder="https://example.com/photo.jpg"/>
            <div className="form-buttons">
              <button type="button" className="cancel-btn" onClick={closeForm}>Cancel</button>
              <button type="submit" className="primary-btn">{editingId !== null ? "Save Changes" : "Add Member"}</button>
            </div>
          </form>
        </div>
      )}
      <div className="team-grid">
        {members.map((member) => (
          <TeamCard
            key={member.id}
            member={member}
            onDelete={handleDelete}
            onEdit={handleEdit}/>
        ))}
      </div>
      {members.length === 0 && (
        <div className="empty-message">
          No team members found. Add your first member!
        </div>
      )}
    </div>
  );
}