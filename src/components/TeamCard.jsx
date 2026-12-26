import { Mail, Trash2 } from "lucide-react";
export default function TeamCard({ member, onDelete, onEdit }) {
  return (
    <div className="team-card">
      <img className="team-avatar" src={member.image || "https://i.pravatar.cc/300?img=1"} alt={member.name}/>
      <h3>{member.name}</h3>
      <span className="team-role">{member.role}</span>
      <p className="team-email"> <Mail size={14}/> {member.email}</p>
      <div className="team-actions">
        <button onClick={() => onEdit(member)}>Edit Member</button>
        <button className="delete-btn" onClick={() => onDelete(member.id)} aria-label={`Delete ${member.name}`}>
          <Trash2 size={17}/>
        </button>
      </div>
    </div>
  );
}