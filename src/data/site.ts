export const site = {
  name:"Martin Patel", email:"martinpatel2408@gmail.com", uniEmail:"MARTINPATEL.ICT24@adaniuni.ac.in",
  github:"https://github.com/Walterwhite10151",
  linkedin:"https://www.linkedin.com/in/martinpatel/",
  resume:"/Martin_Patel_CV.docx",
};
// Counts are derived from these arrays (skills.length) — edit the arrays only.
export const skillDomains = [
 {title:"Programming",skills:["Python","C","Java","JavaScript"]},
 {title:"Embedded & Edge Systems",skills:["Embedded Systems Fundamentals","Edge AI Deployment","IoT"]},
 {title:"Machine Learning & Data Analysis",skills:["NumPy","Pandas","Scikit-learn","Matplotlib","Feature Engineering","Model Evaluation"]},
 {title:"Systems & Software Engineering",skills:["Git","Linux","CI/CD","System Architecture Design","Offline-first Architecture"]},
 {title:"Cloud & Platforms",skills:["Vercel","AWS","Render"]},
];
const A="/images/achievements";
export type Img={src:string;alt:string;w:number;h:number;caption?:string};
export const achievements:{id:string;kicker:string;title:string;org:string;text:string;project?:{name:string;slug:string};role?:string;date?:string;images:Img[]}[] = [
 {id:"national-winner",kicker:"Rank 1",title:"National Winner",org:"AI for All — Physical AI Challenge, 2026",text:"Recognised as a National Winner for SafeGuard-AI. The certificate shown is issued by Arduino: Martin Patel was declared a Top Innovator in the AI For All – Physical AI Edition.",project:{name:"SafeGuard-AI",slug:"safeguard-ai"},
  images:[{src:`${A}/national-winner/summit-group-photo.jpg`,alt:"Team at the India AI Impact Summit 2026 in front of the event backdrop",w:1575,h:1456,caption:"India AI Impact Summit 2026"},
          {src:`${A}/national-winner/arduino-ai-for-all-certificate.jpg`,alt:"Arduino Achievement Certificate: Martin Patel, Top Innovator, AI For All – Physical AI Edition",w:1492,h:1054,caption:"Arduino Achievement Certificate"}]},
 {id:"industry-exhibitor",kicker:"Qualcomm",title:"Selected Industry Exhibitor",org:"India AI Impact Summit 2026",text:"Invited by Qualcomm to demonstrate SafeGuard-AI at the India AI Impact Summit 2026.",project:{name:"SafeGuard-AI",slug:"safeguard-ai"},
  images:[{src:`${A}/industry-exhibitor/qualcomm-exhibition-memorabilia.jpg`,alt:"Qualcomm branded backpack, framed plaque, notebook and event credentials from the exhibition",w:1200,h:1600,caption:"Exhibition memorabilia"}]},
 {id:"top-50",kicker:"Top 50",title:"Top 50 Outstanding Projects",org:"Arduino Physical AI Challenge India 2026",text:"Certificate of Recognition awarded to the Four Tech Engineers Team (a team award). Martin served as Team Leader.",project:{name:"RetroFit",slug:"retrofit"},role:"Team Leader",
  images:[{src:`${A}/top-50/arduino-top-50-certificate.jpg`,alt:"Certificate of Recognition: Top 50 Outstanding Projects, awarded to Four Tech Engineers Team",w:1600,h:1131,caption:"Certificate of Recognition — team award"}]},
 {id:"felicitation",kicker:"Felicitation",title:"Certificate of Felicitation",org:"Adani University — Student Felicitation Ceremony",date:"October 15, 2026",text:"Felicitated for outstanding performance in academics and extra-curricular activities at Adani University's Student Felicitation Ceremony.",
  images:[{src:`${A}/felicitation/ceremony-photo.jpg`,alt:"Adani University Student Felicitation Ceremony, stage with participants",w:1600,h:1066,caption:"Student Felicitation Ceremony"},
          {src:`${A}/felicitation/felicitation-certificate-public.jpg`,alt:"Adani University Certificate of Felicitation (registration number obscured)",w:1600,h:1086,caption:"Certificate (registration number obscured)"}]},
];
export const experience = [
 {role:"Artificial Intelligence Intern",org:"Gothi Tech LLP",when:"June 2026 – July 2026",pts:["Handled data processing and AI prompting tasks.","Assisted in QA testing of services designed for clients.","Supported service evaluation and testing workflows."]},
];
export const leadership = [
 {role:"Team Leader — RetroFit",when:"June 2026 – August 2026",text:"Led a student team in Arduino's Physical AI Challenge 2026, achieving a Top 50 position among 500+ confirmed submissions."},
 {role:"Student Coordinator — Drobotics Conclave 2026",when:"November 2025 – January 2026",text:"Coordinated technical workshops, supported event logistics and industry-academia collaboration for a conclave of 250+ student participants."},
 {role:"Student Volunteer — Adani University",when:"Navdiksha '25 · AISYWLC '25",text:"Contributed to event coordination and managed approximately 200+ participants across the events."},
];
export const research = [
 {t:"Artificial Intelligence & Machine Learning",d:"Learning-based perception, model optimization and data-driven approaches for intelligent decision-making."},
 {t:"Cybersecurity & Intelligent Network Intrusion Detection",d:"Network traffic analysis, intrusion detection systems, real-time threat monitoring, anomaly detection and AI-driven network security."},
 {t:"Embedded AI & Edge Intelligence",d:"TinyML, sensor-based monitoring, predictive maintenance, on-device machine learning and hardware-aware AI deployment on resource-constrained systems."},
];
