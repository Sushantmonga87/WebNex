import { teamMembers } from "../teamMembers.js";

export default function TeamMemberCards() {
  return teamMembers.map((member, index) => (
    <div
      className={"team-block-three col-lg-4 col-md-6 wow fadeInUp"}
      data-wow-delay={index ? `${index * 300}ms` : undefined}
      key={member.id}
    >
      <div className={"inner-box"}>
        <div className={"image-box"}>
          <figure className={"image"}>
            <a href={`/team-details?member=${member.id}`}>
              <img src={member.image} alt={member.name} />
            </a>
          </figure>
          {member.links.length > 0 && (
            <div className={"social-links"}>
              {member.links.map((link) => (
                <a
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  aria-label={`${member.name} ${link.label}`}
                  key={link.label}
                >
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
          )}
        </div>
        <div className={"info-box"}>
          <h4 className={"name"}>
            <a href={`/team-details?member=${member.id}`}>{member.name}</a>
          </h4>
          <span className={"designation"}>{member.designation}</span>
        </div>
      </div>
    </div>
  ));
}
