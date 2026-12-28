import Link from "next/link";

export const metadata = {
  title: "Systems Analyst - Astute 360 Corporation",
  description:
    "Systems Analyst (Multiple) job opening at Astute 360 Corporation, Houston, TX.",
};

export default function SystemsAnalystPage() {
  return (
    <>
      {/* Page Title */}
      <div className="page-title-area transparent-bg1">
        <div className="container">
          <div className="page-title-content text-start">
            <h2>Systems Analyst</h2>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Systems Analyst</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Job Details */}
      <div className="faq-area ptb-60" style={{ background: "#f4f6ff" }}>
        <style>{`
          /* ---- Section stack: clear gap top & bottom between every block ---- */
          .sa-stack > * { margin-top: 0; margin-bottom: 26px; }
          .sa-stack > *:last-child { margin-bottom: 0; }

          /* ---- Cards: comfortable padding, colorful left accent ---- */
          .sa-card {
            background: #fff;
            border-radius: 14px;
            padding: 24px 26px;
            box-shadow: 0 8px 22px rgba(0,0,0,0.08);
            border-left: 6px solid #667eea;
            transition: transform .25s ease, box-shadow .25s ease;
          }
          .sa-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 16px 32px rgba(0,0,0,0.14);
          }
          .sa-card h4 {
            font-weight: 700;
            font-size: 18px;
            margin-bottom: 14px;
            color: #2b2f6b;
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .sa-card p, .sa-card li {
            color: #555;
            line-height: 1.8;
            font-size: 15px;
          }
          .sa-card p { margin: 0 0 10px; }
          .sa-card p:last-child { margin-bottom: 0; }
          .sa-card ul { margin: 0; padding-left: 20px; }
          .sa-card li { margin-bottom: 8px; }
          .sa-card li:last-child { margin-bottom: 0; }

          /* ---- Hero ---- */
          .sa-hero {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: #fff;
            border-radius: 14px;
            padding: 26px 28px;
            box-shadow: 0 10px 26px rgba(102,126,234,0.38);
          }
          .sa-hero h2 {
            font-weight: 700;
            font-size: 24px;
            margin-bottom: 14px;
          }
          .sa-tags {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            font-size: 13.5px;
          }
          .sa-tags li {
            background: rgba(255,255,255,0.20);
            border: 1px solid rgba(255,255,255,0.40);
            padding: 6px 14px;
            border-radius: 30px;
            display: inline-flex;
            align-items: center;
            gap: 7px;
            white-space: nowrap;
          }

          /* ---- Apply ---- */
          .sa-apply {
            background: linear-gradient(135deg, #ff9a5a, #ff4d6d);
            color: #fff;
            border-radius: 14px;
            padding: 24px 26px;
            box-shadow: 0 10px 26px rgba(255,77,109,0.32);
          }
          .sa-apply h4 { color: #fff; margin-bottom: 12px; }
          .sa-apply p { color: #fff; margin: 0; line-height: 1.8; font-size: 15px; }
          .sa-apply a { color: #fff; font-weight: 700; text-decoration: underline; }

          /* ---- Two column (desktop) ---- */
          .sa-2col > .sa-card { margin-bottom: 26px; }
          .sa-2col > .sa-card:last-child { margin-bottom: 0; }
          @media (min-width: 768px) {
            .sa-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; }
            .sa-2col > .sa-card { margin-bottom: 0; }
          }
        `}</style>

        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10 col-md-11 col-12 sa-stack">

              {/* Header */}
              <div className="sa-hero">
                <h2>Systems Analyst (Multiple)</h2>
                <ul className="sa-tags">
                  <li><i className="fas fa-briefcase" /> Full Time</li>
                  <li><i className="fas fa-clock" /> 8:00AM-5:30PM, Mon-Fri</li>
                  <li><i className="fas fa-calendar-alt" /> 40hrs/wk</li>
                  <li><i className="fas fa-map-marker-alt" /> Houston, TX</li>
                </ul>
              </div>

              {/* Position Summary */}
              {/* <div className="sa-card d-none">
                <h4><i className="fas fa-user-tie" style={{ color: "#667eea", marginRight: "6px" }} /> Position Summary</h4>
                <p>
                  Analyze user access requests and support application security
                  administration activities for enterprise systems based on
                  established business procedures and user requirements. Maintain
                  user accounts, authorization profiles, and role assignments to
                  ensure appropriate system access and operational support.
                </p>
              </div> */}

              {/* Responsibilities */}
              <div className="sa-card" style={{ borderLeftColor: "#764ba2" }}>
                <h4><i className="fas fa-tasks" style={{ color: "#764ba2", marginRight: "6px" }} /> Key Responsibilities</h4>
                <ul>
                  <li>
                    Assist in user provisioning and de-provisioning activities
                    across development, testing, and production environments.
                  </li>
                  <li>
                    Troubleshoot application access issues, authorization errors,
                    and password-related problems by coordinating with internal
                    support teams and business users.
                  </li>
                  <li>
                    Monitor user access requests and maintain documentation
                    related to role assignments, access approvals, and security
                    support activities.
                  </li>
                  <li>
                    Support segregation-of-duties (SoD) review processes and
                    assist in implementing approved corrective actions.
                  </li>
                  <li>
                    Participate in testing activities related to system updates,
                    access changes, and application enhancements to verify proper
                    user access functionality.
                  </li>
                  <li>
                    Prepare reports related to user access and security support
                    activities for internal review purposes.
                  </li>
                  <li>
                    Coordinate with business users to gather access-related
                    requirements and implement approved changes within enterprise
                    applications.
                  </li>
                  <li>
                    Provide end-user support related to application access, role
                    updates, and security related service requests.
                  </li>
                </ul>
              </div>

              {/* Two column: Travel + Location/Qualifications */}
              <div className="sa-2col">
                <div className="sa-card" style={{ borderLeftColor: "#ff9a5a" }}>
                  <h4><i className="fas fa-plane" style={{ color: "#ff9a5a", marginRight: "6px" }} /> Travel</h4>
                  <p>
                    Travel To Various Unanticipated Locations Through Out USA. 25%
                    or less limited domestic travel in a year to client sites based
                    on client and/or project requirement.
                  </p>
                </div>

                <div className="sa-card" style={{ borderLeftColor: "#20c997" }}>
                  <h4><i className="fas fa-graduation-cap" style={{ color: "#20c997", marginRight: "6px" }} /> Location &amp; Qualifications</h4>
                  <p><strong>Based:</strong> Houston, TX.</p>
                  <p>
                    Associate&rsquo;s degree in Science, Computer Application,
                    Commerce, Business Administration.
                  </p>
                  <p>
                    3 years&rsquo; work experience in Segregation-of-Duties (SoD),
                    SAP S/4HANA, SAP Fiori, SAP ECC, SAP GRC Access Control, SAP
                    authorization tools including SU01, SU53, PFCG, STAUTHTRACE,
                    ServiceNow, JIRA, role-based access control (RBAC), SQL/Oracle,
                    and Microsoft Office.
                  </p>
                </div>
              </div>

              {/* How to Apply */}
              <div className="sa-apply">
                <h4><i className="fas fa-paper-plane" style={{ marginRight: "6px" }} /> How to Apply</h4>
                <p>
                  Send resume: Astute 360 Corporation Subject line: Attn: HR
                  (Ref Code:SA27) mail to 6065 Hillcroft Street, Suite 410,
                  Houston, TX 77081 or email:{" "}
                  <a href="mailto:hr@astute360corp.com">hr@astute360corp.com</a>
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
