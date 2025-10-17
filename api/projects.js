export default function handler(req, res) {
  const projects = [
    {
      id: 1,
      title: "Web Design Agency",
      description: "เว็บไซต์พอร์ตโฟลิโอสำหรับนักออกแบบเว็บ ใช้ React, TailwindCSS",
      link: "https://webdisignagency-rh54.vercel.app/",
      tech: ["React", "TailwindCSS"],
      image: "https://via.placeholder.com/600x400?text=Web+Design+Agency"
    },
    {
      id: 2,
      title: "Web Portfolio (Artist)",
      description: "พอร์ตโฟลิโอสำหรับนักวาดภาพ ใช้ React, TailwindCSS",
      link: "https://react-tailwind-portfolio-gallery-we-tan.vercel.app/",
      tech: ["React", "TailwindCSS"],
      image: "https://via.placeholder.com/600x400?text=Web+Portfolio+(Artist)"
    }
  ];

  res.status(200).json(projects);
}
