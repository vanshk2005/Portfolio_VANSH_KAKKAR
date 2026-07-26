import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineering Intern</h4>
                <h5>Nomura</h5>
              </div>
              <h3>June 2026 - Present</h3>
            </div>
            <p>
              Developed responsive enterprise web applications using React.js, Java, Spring Boot, and C#/.NET. Built reusable UI components, contributed to backend services and APIs, collaborated using Git-based workflows, and followed agile development practices in a corporate environment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
