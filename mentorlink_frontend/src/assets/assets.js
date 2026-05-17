export const assets = {
   mentorlink_logo,
   profile_pic,
   dropdown_icon,
   group_profiles,
   header_img,
   arrow_icon,
   softwareDevImgIcon,
   fullStackImgIcon,
   aiImgIcon,
   cloudImgIcon,
   cybersecurityImgIcon,
   dataSciImgIcon,
   appointment_img,
   verified_icon,
   info_icon,
   about_image,
   contact_image
}


export const mentors = [
  {
    _id: 1,
    name: "Sahana Perera",
    title: "Software Developer",
    company: "TechNova Solutions",
    experience: 5,
    experience_display: "5 years",
    skills: ["Java", "Python", "React", "SQL"],
    hourly_rate: 25,
    hourly_rate_display: "$25/hr",
    availability: "Full-time",
    rating: 4.6,
    image: softwareDevImg,
    speciality: "Software",
    address:  { line1: "123 Main Street", line2: "Colombo 07, Sri Lanka" },
    about: "Sahana Perera is an experienced Full-Stack Developer specializing in modern web applications. She enjoys building scalable systems using Node.js and React. Sahana is passionate about creating seamless user experiences and teaching others about best coding practices. Outside work, she contributes to community tech workshops and hackathons."
  },
  {
    _id: 2,
    name: "Aarav Kumar",
    title: "Full-Stack Developer",
    company: "CodeWave Labs",
    experience: 4,
    experience_display: "4 years",
    skills: ["JavaScript", "Node.js", "React", "MongoDB"],
    hourly_rate: 30,
    hourly_rate_display: "$30/hr",
    availability: "Part-time",
    rating: 4.8,
    image: fullStackImg,
    speciality: "Full-Stack",
    address: { line1: "45 Temple Road", line2: "Jaffna, Northern Province" },
    about: "Aarav Kumar is a passionate Software Developer with extensive experience in Java and Python. He has led multiple projects in web and software development. Aarav believes in writing clean, efficient code and mentoring junior developers. In his free time, he contributes to open-source projects and enjoys learning new technologies."
    
  },
  {
    _id: 3,
    name: "Ravi Senanayake",
    title: "Cloud Engineer",
    company: "SkyNet Technologies",
    experience: 6,
    experience_display: "6 years",
    skills: ["AWS", "Azure", "Docker", "Kubernetes"],
    hourly_rate: 35,
    hourly_rate_display: "$35/hr",
    availability: "Full-time",
    rating: 4.7,
    image: cloudImg,
    speciality: "Cloud",
    address: { line1: "9 Sea View Avenue", line2: "Galle, Southern Province" },
    about: "Ravi Senanayake is a Cloud Engineer with expertise in AWS and Azure platforms. He has implemented cloud solutions for numerous enterprises, focusing on scalability and security. Ravi enjoys mentoring engineers in DevOps practices and modern cloud architecture. In his spare time, he experiments with new cloud services and automation tools."
  },
  {
    _id: 4,
    name: "Dilan Jayawardena",
    title: "AI Engineer",
    company: "NeuroTech AI",
    experience: 7,
    experience_display: "7 years",
    skills: ["Python", "TensorFlow", "PyTorch", "NLP"],
    hourly_rate: 40,
    hourly_rate_display: "$40/hr",
    availability: "Part-time",
    rating: 4.9,
    image: aiImg,
    speciality: "AI",
    address:  { line1: "78 Station Road", line2: "Kandy, Central Province" },
    about: "Dilan Jayawardena is a Cybersecurity Specialist with a strong background in ethical hacking and threat analysis. He helps organizations secure their networks and data from cyber threats. Dilan is passionate about teaching cybersecurity best practices and mentoring aspiring security professionals. Outside work, he enjoys participating in cybersecurity competitions and CTF events."
  },
  {
    _id: 5,
    name: "Nisha Fernando",
    title: "Cybersecurity Specialist",
    company: "SecureNet Global",
    experience: 8,
    experience_display: "8 years",
    skills: ["Ethical Hacking", "Firewalls", "SIEM", "Cryptography"],
    hourly_rate: 38,
    hourly_rate_display: "$38/hr",
    availability: "Full-time",
    rating: 4.8,
    image: cybersecurityImg,
    speciality: "Cybersecurity",
    address: { line1: "56 Hilltop Lane", line2: "Nuwara Eliya, Central Province" },
    about: "Nisha Fernando is an AI Engineer specializing in machine learning and NLP applications. She has developed intelligent systems that improve business decision-making. Nisha enjoys exploring deep learning techniques and sharing knowledge with students and professionals. Her hobbies include writing AI tutorials and participating in AI research communities."
    
  },
  {
    _id: 6,
    name: "Anjali Rajapaksha",
    title: "Data Scientist",
    company: "DataWiz Analytics",
    experience: 6,
    experience_display: "6 years",
    skills: ["Python", "R", "SQL", "Machine Learning"],
    hourly_rate: 37,
    hourly_rate_display: "$37/hr",
    availability: "Part-time",
    rating: 4.7,
    image: dataSciImg,
    speciality: "Data",
    address: { line1: "22 Market Street", line2: "Trincomalee, Eastern Province" },
    about: "Anjali Rajapaksha is a Data Scientist who turns raw data into actionable insights. She specializes in predictive modeling and data visualization. Anjali is passionate about mentoring students in data science and machine learning techniques. She also enjoys writing technical blogs and participating in data challenges to stay updated."
  },
  {
    _id: 7,
    name: "Kiran Wickramasinghe",
    title: "DevOps Engineer",
    company: "CloudOps Hub",
    experience: 5,
    experience_display: "5 years",
    skills: ["CI/CD", "Jenkins", "Docker", "Kubernetes"],
    hourly_rate: 33,
    hourly_rate_display: "$33/hr",
    availability: "Full-time",
    rating: 4.6,
    image: devopsImg,
    speciality: "Cloud",
    address: { line1: "5 Green Park Drive", line2: "Batticaloa, Eastern Province" },
    about: "Kiran Wickramasinghe is a DevOps Engineer with hands-on experience in CI/CD pipelines and container orchestration. He focuses on automating deployments and improving software delivery efficiency. Kiran enjoys mentoring teams on DevOps best practices and exploring new automation tools. In his free time, he experiments with cloud-native applications."
  },
  {
    _id: 8,
    name: "Praveen De Silva",
    title: "UI/UX Designer",
    company: "PixelCraft Studios",
    experience: 3,
    experience_display: "3 years",
    skills: ["Figma", "Adobe XD", "Sketch", "Prototyping"],
    hourly_rate: 22,
    hourly_rate_display: "$22/hr",
    availability: "Part-time",
    rating: 4.5,
    image: uiuxImg,
    speciality: "Software",
    address: { line1: "301 Palm Grove", line2: "Negombo, Western Province" },
    about: "Praveen De Silva is an IT Project Manager experienced in Agile and Scrum methodologies. He leads cross-functional teams to deliver projects on time and within budget. Praveen enjoys mentoring new project managers and improving team efficiency. Outside of work, he participates in tech conferences and workshops."
  },
  {
    _id: 9,
    name: "Meera Silva",
    title: "IT Project Manager",
    company: "AgileWorks Ltd",
    experience: 9,
    experience_display: "9 years",
    skills: ["Agile", "Scrum", "Leadership", "Jira"],
    hourly_rate: 36,
    hourly_rate_display: "$36/hr",
    availability: "Full-time",
    rating: 4.8,
    image: projectManagerImg,
    speciality: "Software",
    address: { line1: "17 Lake View Road", line2: "Kurunegala, North Western Province" },
    about: "Meera Silva is a talented UI/UX Designer focused on creating intuitive and visually appealing interfaces. She collaborates closely with developers to ensure seamless user experiences. Meera enjoys mentoring junior designers and sharing design best practices. She also loves exploring the latest trends in digital design and prototyping."
    
  },
  {
    _id: 10,
    name: "Lakshmi Nadarajah",
    title: "Business Analyst",
    company: "Insight Tech",
    experience: 4,
    experience_display: "4 years",
    skills: ["Requirement Analysis", "SQL", "Documentation", "Communication"],
    hourly_rate: 28,
    hourly_rate_display: "$28/hr",
    availability: "Part-time",
    rating: 4.4,
    image: businessAnalystImg,
    speciality: "Data",
    address: { line1: "88 Sunrise Avenue", line2: "Matara, Southern Province" } ,
    about: "Lakshmi Nadarajah is a Business Analyst who bridges the gap between business needs and technical solutions. She specializes in requirement gathering, documentation, and data analysis. Lakshmi enjoys mentoring junior analysts and sharing industry best practices. She also participates in workshops and continuous learning programs."
  },
];



// src/assets/mentors.js

// Import images (replace with your actual images)
import softwareDevImg from './images/software-developer.jpg';
import fullStackImg from './images/full-stack-developer.jpg';
import cloudImg from './images/cloud-engineer.jpg';
import aiImg from './images/ai-engineer.jpg';
import cybersecurityImg from './images/cybersecurity-specialist.jpg';
import dataSciImg from './images/data-scientist.jpg';
import devopsImg from './images/devops-engineer.jpg';
import uiuxImg from './images/ui-ux-designer.jpg';
import projectManagerImg from './images/it-project-manager.jpg';
import businessAnalystImg from './images/business-analyst.jpg';
import mentorlink_logo from './images/mentorlink-logo.png';
import profile_pic from './images/profile_pic.jpeg';
import dropdown_icon from './images/dropdown_icon.png';
import group_profiles from './images/group_profiles.png';
import header_img from './images/header_img.png';
import arrow_icon from './images/arrow_icon.png';
import softwareDevImgIcon from './images/softwareDevImgIcon.png';
import fullStackImgIcon from './images/fullStackImgIcon.png';
import aiImgIcon from './images/aiImgIcon.png';
import cloudImgIcon from './images/cloudImgIcon.png';
import cybersecurityImgIcon from './images/cybersecurityImgIcon.png';
import dataSciImgIcon from './images/dataSciImgIcon.png';
import appointment_img from './images/appointment_img.png';
import verified_icon from './images/verified_icon.png';
import info_icon from './images/info_icon.png';
import about_image from './images/about_image.jpg';
import contact_image from './images/contact_image.jpg';




export const specialityData = [
  { name: "Software Developer", image: softwareDevImg },
  { name: "Full-Stack Developer", image: fullStackImg },
  { name: "Cloud Engineer", image: cloudImg },
  { name: "AI Engineer", image: aiImg },
  { name: "Cybersecurity Specialist", image: cybersecurityImg },
  { name: "Data Scientist", image: dataSciImg },
  { name: "DevOps Engineer", image: devopsImg },
  { name: "UI/UX Designer", image: uiuxImg },
  { name: "IT Project Manager", image: projectManagerImg },
  { name: "Business Analyst", image: businessAnalystImg },
];


export const mentorSpecialties = [
  { speciality: "Software", image: softwareDevImgIcon },
  { speciality: "Full-Stack", image: fullStackImgIcon },
  { speciality: "AI", image: aiImgIcon },
  { speciality: "Cloud", image: cloudImgIcon },
  { speciality: "Cybersecurity", image: cybersecurityImgIcon },
  { speciality: "Data", image: dataSciImgIcon },
];



// const mentors = [
//   {
//     _id: 1,
//     name: "Aarav Kumar",
//     title: "Software Developer",
//     company: "TechNova Solutions",
//     experience: 5, // internal number
//     experience_display: "5 years",
//     skills: ["Java", "Python", "React", "SQL"],
//     hourly_rate: 25,
//     hourly_rate_display: "$25/hr",
//     availability: "Full-time",
//     rating: 4.6,
//     image: softwareDevImg,
//     speciality: "Software",
  
//   },
//   {
//     _id: 2,
//     name: "Sahana Perera",
//     title: "Full-Stack Developer",
//     company: "CodeWave Labs",
//     experience: 4,
//     experience_display: "4 years",
//     skills: ["JavaScript", "Node.js", "React", "MongoDB"],
//     hourly_rate: 30,
//     hourly_rate_display: "$30/hr",
//     availability: "Part-time",
//     rating: 4.8,
//     image: fullStackImg,
//     speciality: "Full-Stack",
//   },
//   {
//     _id: 3,
//     name: "Ravi Senanayake",
//     title: "Cloud Engineer",
//     company: "SkyNet Technologies",
//     experience: 6,
//     experience_display: "6 years",
//     skills: ["AWS", "Azure", "Docker", "Kubernetes"],
//     hourly_rate: 35,
//     hourly_rate_display: "$35/hr",
//     availability: "Full-time",
//     rating: 4.7,
//     image: cloudImg,
//     speciality: "Cloud",
//   },
//   {
//     _id: 4,
//     name: "Nisha Fernando",
//     title: "AI Engineer",
//     company: "NeuroTech AI",
//     experience: 7,
//     experience_display: "7 years",
//     skills: ["Python", "TensorFlow", "PyTorch", "NLP"],
//     hourly_rate: 40,
//     hourly_rate_display: "$40/hr",
//     availability: "Part-time",
//     rating: 4.9,
//     image: aiImg,
//     speciality: "AI",
//   },
//   {
//     _id: 5,
//     name: "Dilan Jayawardena",
//     title: "Cybersecurity Specialist",
//     company: "SecureNet Global",
//     experience: 8,
//     experience_display: "8 years",
//     skills: ["Ethical Hacking", "Firewalls", "SIEM", "Cryptography"],
//     hourly_rate: 38,
//     hourly_rate_display: "$38/hr",
//     availability: "Full-time",
//     rating: 4.8,
//     image: cybersecurityImg,
//     speciality: "Cybersecurity",
//   },
//   {
//     _id: 6,
//     name: "Anjali Rajapaksha",
//     title: "Data Scientist",
//     company: "DataWiz Analytics",
//     experience: 6,
//     experience_display: "6 years",
//     skills: ["Python", "R", "SQL", "Machine Learning"],
//     hourly_rate: 37,
//     hourly_rate_display: "$37/hr",
//     availability: "Part-time",
//     rating: 4.7,
//     image: dataSciImg,
//     speciality: "Data",
//   },
//   {
//     _id: 7,
//     name: "Kiran Wickramasinghe",
//     title: "DevOps Engineer",
//     company: "CloudOps Hub",
//     experience: 5,
//     experience_display: "5 years",
//     skills: ["CI/CD", "Jenkins", "Docker", "Kubernetes"],
//     hourly_rate: 33,
//     hourly_rate_display: "$33/hr",
//     availability: "Full-time",
//     rating: 4.6,
//     image: devopsImg,
//     speciality: "Cloud",
//   },
//   {
//     _id: 8,
//     name: "Meera Silva",
//     title: "UI/UX Designer",
//     company: "PixelCraft Studios",
//     experience: 3,
//     experience_display: "3 years",
//     skills: ["Figma", "Adobe XD", "Sketch", "Prototyping"],
//     hourly_rate: 22,
//     hourly_rate_display: "$22/hr",
//     availability: "Part-time",
//     rating: 4.5,
//     image: uiuxImg,
//     speciality: "Software",
  
//   },
//   {
//     _id: 9,
//     name: "Praveen De Silva",
//     title: "IT Project Manager",
//     company: "AgileWorks Ltd",
//     experience: 9,
//     experience_display: "9 years",
//     skills: ["Agile", "Scrum", "Leadership", "Jira"],
//     hourly_rate: 36,
//     hourly_rate_display: "$36/hr",
//     availability: "Full-time",
//     rating: 4.8,
//     image: projectManagerImg,
//     speciality: "Software",
  
//   },
//   {
//     _id: 10,
//     name: "Lakshmi Nadarajah",
//     title: "Business Analyst",
//     company: "Insight Tech",
//     experience: 4,
//     experience_display: "4 years",
//     skills: ["Requirement Analysis", "SQL", "Documentation", "Communication"],
//     hourly_rate: 28,
//     hourly_rate_display: "$28/hr",
//     availability: "Part-time",
//     rating: 4.4,
//     image: businessAnalystImg,
//     speciality: "Data",
//   },
// ];

// export default mentors;
