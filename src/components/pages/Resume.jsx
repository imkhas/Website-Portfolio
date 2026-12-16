import React from 'react'

const Resume = () => (
  <div>
    <p className="section-title">Background</p>

    <h3 className="section-heading">Work Experience</h3>

    <div className="timeline" data-stagger>
      <div className="timeline-item">
        <h3>AI Engineer Intern</h3>
        <div className="timeline-date">May 2026 – August 2026</div>
        <div className="timeline-org">Robomy Sdn Bhd, Kuala Lumpur, Malaysia</div>
        <p style={{ marginTop: 10, marginBottom: 10 }}><strong>Technologies:</strong> Python, PyTorch, YOLO, TensorFlow Lite, Kotlin, CVAT, Raspberry Pi</p>
        <p style={{ marginBottom: 14 }}>Worked on computer vision and edge AI projects involving object detection models, covering dataset preparation, model development, performance evaluation, and deployment on resource-constrained devices.</p>
        <ul>
          <li>Engineered and validated computer vision datasets using CVAT for object detection model training and evaluation.</li>
          <li>Developed machine learning workflows covering data preprocessing, model training and performance optimization.</li>
          <li>Conducted edge AI inference experiments on Raspberry Pi to evaluate object detection performance on resource-constrained hardware.</li>
          <li>Developed an Android application using Kotlin and TensorFlow Lite to perform real-time object detection on mobile devices.</li>
          <li>Optimized mobile inference using NNAPI and GPU delegation with CPU fallback to improve on-device performance.</li>
          <li>Standardized and documented AI workflows from dataset preparation to edge deployment to improve reproducibility.</li>
        </ul>
      </div>

      <div className="timeline-item">
        <h3>Data Analyst Intern</h3>
        <div className="timeline-date">September 2025 – December 2025</div>
        <div className="timeline-org">Port Klang Free Zone Sdn Bhd, Klang, Malaysia</div>
        <p style={{ marginTop: 10, marginBottom: 10 }}><strong>Technologies:</strong> Python, SQL, Microsoft Excel, Power BI</p>
        <p style={{ marginBottom: 14 }}>Worked with procurement and finance datasets to support business reporting and data-driven decision-making, including data preparation, ETL processes, reporting automation, and dashboard development.</p>
        <ul>
          <li>Performed ETL processes on large-scale procurement datasets to clean and consolidate data for business reporting.</li>
          <li>Developed Python automation scripts to extract and transform raw datasets into standardized formats for Power BI reporting.</li>
          <li>Developed and maintained Power BI dashboards to visualize procurement performance and supplier trends.</li>
          <li>Collaborated with Procurement, Finance and IT teams to gather reporting requirements and validate data accuracy.</li>
          <li>Analyzed procurement data to identify purchasing inefficiencies and cost-saving opportunities, contributing to a 15% improvement in procurement cycle time through data-driven recommendations.</li>
        </ul>
      </div>

      <div className="timeline-item">
        <h3>Junior Web Developer Intern</h3>
        <div className="timeline-date">October 2021 – March 2022</div>
        <div className="timeline-org">Pantai Bharu Holdings Sdn Bhd, Klang, Malaysia</div>
        <p style={{ marginTop: 10, marginBottom: 10 }}><strong>Technologies:</strong> PHP, MySQL, HTML, CSS, JavaScript</p>
        <p style={{ marginBottom: 14 }}>Worked on internal web applications and business systems, covering frontend development, backend functionality, and database management.</p>
        <ul>
          <li>Developed and maintained internal web applications covering frontend and backend functionalities.</li>
          <li>Designed website interfaces using HTML and CSS to improve usability and user experience.</li>
          <li>Integrated APIs to enable communication between web applications and external services.</li>
          <li>Designed MySQL databases to support data storage and retrieval for business applications.</li>
          <li>Developed a café food-ordering web application that streamlined the ordering process and reduced customer wait times by 25%.</li>
          <li>Built a customer information portal for the Proton department to simplify customer data entry and retrieval.</li>
          <li>Identified and fixed frontend bugs to improve application stability and user experience.</li>
        </ul>
      </div>
    </div>

    <h3 className="section-heading" style={{ marginTop: 60 }}>Education</h3>

    <div className="timeline" data-stagger>
      <div className="timeline-item">
        <h3>UNIVERSITI TEKNOLOGI MARA</h3>
        <div className="timeline-date">October 2022 - March 2026</div>
        <div className="timeline-org">
          Bachelor Of Information Systems (Hons.) Intelligent Systems Engineering<br />
          Shah Alam, MY<br />
          CGPA: 3.48
        </div>
        <p><strong>Relevant Coursework:</strong> Machine Learning, Data Mining, Time Series Analysis and Forecasting, Optimization Algorithms and Applications, Fuzzy Logic, Programming For Data Science</p>
      </div>

      <div className="timeline-item">
        <h3>POLITEKNIK SULTAN HAJI AHMAD SHAH (POLISAS)</h3>
        <div className="timeline-date">December 2018 - July 2022</div>
        <div className="timeline-org">
          Diploma In Business Information Systems<br />
          Kuantan, MY<br />
          CGPA: 3.68
        </div>
        <p><strong>Relevant Coursework:</strong> Web development, Web Programming, Database Management System, Project Management, Digital Entrepreneurship Development</p>
      </div>
    </div>

    <div className="resume-download">
      <a href="/assets/resume.pdf" download="Muhamad_Imran_Resume.pdf">
        <ion-icon name="download-outline"></ion-icon>
        <span>Download CV</span>
      </a>
    </div>
  </div>
)

export default Resume