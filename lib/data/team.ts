type Member = { name: string; title: string; image: string; linkedin?: string }

type Group = {
  id: string
  name: string
  summary: string
  members: Member[]
}

// Only names, roles, photos and public LinkedIn profiles are shown here. Do not add
// personal emails, phone numbers, schools, ages or personal social accounts.
export const teamGroups: Group[] = [
  {
    id: "executive-board",
    name: "Executive board",
    summary: "The executive board sets direction for Code4Hope and leads outreach, marketing, events and community.",
    members: [
      {
        name: "Aryan Mittal",
        title: "Founder & Executive Director",
        image: "https://docs.code4hope.net/img/team-1.jpg",
        linkedin: "https://www.linkedin.com/in/aryan-mittal11/",
      },
      {
        name: "Krish Tated",
        title: "Executive Director of Outreach",
        image: "https://docs.code4hope.net/img/team-2.jpg",
        linkedin: "https://www.linkedin.com/in/krish-tated-388198293/",
      },
      {
        name: "Maira Batra",
        title: "Executive Director of Marketing",
        image: "https://docs.code4hope.net/img/team-3.jpg",
        linkedin: "https://www.linkedin.com/in/maira-batra-054746352/",
      },
      {
        name: "Ranya Chaudhary",
        title: "Executive Event Director",
        image: "/team1.jpeg",
        linkedin: "https://www.linkedin.com/in/ranya-chaudhary-b41169375/",
      },
      {
        name: "Sarvin Bhutani",
        title: "Executive Director of Community",
        image: "/exec_director_community.jpeg",
      },
    ],
  },
  {
    id: "outreach",
    name: "Outreach team",
    summary: "Connects with students, educational institutions and charitable organizations.",
    members: [
      {
        name: "Aryan Varshney",
        title: "Outreach Director",
        image: "https://myainak.org/wp-content/uploads/2024/08/aryan.png",
      },
      {
        name: "Aakansha Sharma",
        title: "Director of Outreach & Legal Operations",
        image: "/team5.JPG",
      },
      {
        name: "Madhav Kuruba",
        title: "Outreach Director",
        image: "/madhav.jpeg",
      },
    ],
  },
  {
    id: "chapters",
    name: "Chapter leads",
    summary: "Run Code4Hope chapters outside New Jersey, where our founder leads the original chapter.",
    members: [
      {
        name: "Malay Patel",
        title: "India Chapter Lead",
        image: "/team/malay-patel.png",
        linkedin: "https://www.linkedin.com/in/malay-patel-dev/",
      },
      {
        name: "Gong Ming",
        title: "Singapore Chapter Lead",
        image: "/team/gong-ming.jpg",
      },
    ],
  },
]
