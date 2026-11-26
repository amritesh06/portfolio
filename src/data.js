// ---- Edit everything here. Empty string = placeholder (button shows "Coming soon"). ----
export const links={
  email:"[ADD YOUR EMAIL]",
  linkedin:"[ADD LINKEDIN URL]",
  github:"https://github.com/amriteshdas",
  resume:"/resume.pdf" // put your PDF at public/resume.pdf
};
export const nav=["Home","About","Skills","Projects","Experience","Contact"];
export const skills=[
  {group:"Programming",icon:"Code2",items:["Java","Python","C","JavaScript","SQL"],wide:true},
  {group:"Frontend",icon:"Layout",items:["React.js","HTML5","CSS3","Tailwind CSS"]},
  {group:"Backend",icon:"Server",items:["Django","Flask","REST APIs"]},
  {group:"AI & Machine Learning",icon:"Brain",items:["OpenCV","MediaPipe","YOLOv8","Computer Vision"],wide:true},
  {group:"Tools",icon:"Wrench",items:["Git","GitHub","VS Code","Netlify","Render"]}
];
export const projects=[
  {title:"JobTrack",icon:"Briefcase",hue:215,desc:"A full-stack job and recruitment platform connecting job seekers and employers.",tech:["React","Django REST Framework","PostgreSQL","Tailwind CSS"],github:"",demo:""},
  {title:"College RAG Assistant",icon:"Bot",hue:265,desc:"An intelligent Retrieval-Augmented Generation assistant that answers college-related queries using institutional documents.",tech:["Python","LangChain","Hugging Face","ChromaDB","Streamlit"],github:"",demo:""},
  {title:"AI Background Remover",icon:"ImageOff",hue:190,desc:"An AI-powered application that removes image backgrounds using deep learning.",tech:["Python","Flask","U²-Net"],github:"",demo:""},
  {title:"Movie Hub",icon:"Film",hue:340,desc:"A movie discovery application powered by the OMDb API.",tech:["React","JavaScript","REST API"],github:"",demo:""},
  {title:"Sorting Visualizer",icon:"BarChart3",hue:160,desc:"An interactive tool that demonstrates how sorting algorithms work, step by step.",tech:["HTML","CSS","JavaScript"],github:"",demo:""},
  {title:"Gesture-Controlled Hardware",icon:"Hand",hue:30,desc:"A computer vision system that uses hand gestures to control hardware.",tech:["Python","MediaPipe","OpenCV","Arduino"],github:"",demo:""}
];
export const timeline=[
  {when:"2023 – 2027",title:"B.Tech in CSE (AI & ML)",org:"College of Engineering & Management, Kolaghat",note:"Currently pursuing."},
  {when:"[ADD DATE]",title:"[ADD INTERNSHIP / ROLE]",org:"[ADD ORGANISATION]",note:"Describe what you built or learned.",placeholder:true},
  {when:"[ADD DATE]",title:"[ADD CERTIFICATION]",org:"[ADD ISSUER]",note:"Add credential link if available.",placeholder:true},
  {when:"[ADD DATE]",title:"[ADD HACKATHON / ACHIEVEMENT]",org:"[ADD EVENT]",note:"Add only verified achievements.",placeholder:true}
];
