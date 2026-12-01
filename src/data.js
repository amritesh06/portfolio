// ---- Edit everything here. Empty string = placeholder (button shows "Coming soon"). ----
export const links={
  email:"work.amritesh@gmail.com",
  linkedin:"https://www.linkedin.com/in/amriteshdas",
  github:"https://github.com/amritesh06",
  resume:"/resume.pdf"
};
export const nav=["Home","About","Skills","Projects","Contact"];
export const skills=[
  {group:"Programming",icon:"Code2",items:["Python","JavaScript","C"]},
  {group:"Frontend",icon:"Layout",items:["HTML5","CSS3","JavaScript","React.js","Tailwind CSS","Responsive Web Design"],wide:true},
  {group:"Backend",icon:"Server",items:["Django","Django REST Framework","Flask","REST APIs"]},
  {group:"Database & Auth",icon:"Database",items:["PostgreSQL","JWT Authentication","RBAC"]},
  {group:"Core CS",icon:"BookOpen",items:["Data Structures & Algorithms","OOP","DBMS","Operating Systems","Computer Networks"]},
  {group:"AI & Image Processing",icon:"Brain",items:["OpenCV","YOLO","MediaPipe","U²-Net","rembg","Image Processing"],wide:true},
  {group:"Tools & Platforms",icon:"Wrench",items:["Git","GitHub","VS Code","Netlify","Render"]}
];
export const projects=[
  {title:"JobTrack",icon:"Briefcase",hue:215,desc:"A full-stack job and recruitment platform for job seekers and employers: job search and filtering, applications, saved jobs and application tracking, plus employer tools for posting jobs and managing applicants. Secured with JWT authentication and role-based access control.",tech:["React.js","Django","Django REST Framework","PostgreSQL","JavaScript","Tailwind CSS","JWT"],github:"https://github.com/amritesh06/JobTrack",demo:"https://lnkd.in/p/dx2GgTz6"},
  {title:"AI Background Remover",icon:"ImageOff",hue:190,desc:"A web application for automatic image background removal using the U²-Net model through rembg, with drag-and-drop upload, progress tracking and PNG export.",tech:["Flask","Python","U²-Net","rembg"],github:"https://github.com/amritesh06/background-remover",demo:"https://lnkd.in/p/dxbhFtcn"},
  {title:"Sorting Visualizer",icon:"BarChart3",hue:160,desc:"An interactive web app that visualizes Bubble, Selection and Insertion Sort step by step with real-time animations.",tech:["HTML","CSS","JavaScript"],github:"https://github.com/amritesh06/Sorting-Visualizer",demo:"https://lnkd.in/p/dxjTj4vQ"},
  {title:"Resume Builder Web App",icon:"FileText",hue:300,desc:"A responsive resume builder with dynamic, customizable sections, modern animations and one-click A4 export.",tech:["HTML","CSS","JavaScript"],github:"https://github.com/amritesh06/resume_builder",demo:"https://lnkd.in/p/dNYuXr6V"},
  {title:"College RAG Assistant",icon:"Bot",hue:265,desc:"An intelligent Retrieval-Augmented Generation assistant that answers college-related queries using institutional documents.",tech:["Python","LangChain","Hugging Face","ChromaDB","Streamlit"],github:"https://github.com/amritesh06/cemk-rag-assistant",demo:""},
  {title: "Online Canvas",icon: "Palette",hue: 220,desc: "A dark-themed online drawing application featuring freehand drawing, text, shape tools, undo/redo, erasing, and image export.",tech: ["HTML", "CSS", "JavaScript", "Canvas API"],github: "",demo: "https://lnkd.in/p/dzn9VAJU"},
  {title:"Gesture-Controlled Hardware",icon:"Hand",hue:30,desc:"A computer vision system that uses hand gestures to control hardware.",tech:["Python","MediaPipe","OpenCV","Arduino"],github:"https://github.com/amritesh06/gesture_led_control-opencv",demo:"https://lnkd.in/p/dWdcFEsj"}
];
