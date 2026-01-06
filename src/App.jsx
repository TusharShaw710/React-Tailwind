import './App.css'
import Card from './component/Card'

function App() {
  const profileCards = [
  {
    id: 1,
    coverImage: "https://images.unsplash.com/photo-1503264116251-35a269479413?w=1200",
    profileImage: "https://randomuser.me/api/portraits/men/32.jpg",
    profileRingColors: ["#ff4d4f", "#ffa940", "#36cfc9", "#597ef7"],
    name: "Noah Thompson",
    bio: "Product Designer who focuses on simplicity & usability.",
    stats: { likes: 72900, posts: 828, views: 342900 },
    socialLinks: {
      instagram: "https://www.instagram.com/designers",
      twitter: "https://twitter.com/design",
      threads: "https://www.threads.net/@designers"
    },
    actions: { addProfile: true }
  },
  {
    id: 2,
    coverImage: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?w=1200",
    profileImage: "https://randomuser.me/api/portraits/women/45.jpg",
    profileRingColors: ["#9254de", "#ff85c0", "#73d13d", "#40a9ff"],
    name: "Emma Wilson",
    bio: "UX Researcher passionate about human-centered design.",
    stats: { likes: 61500, posts: 542, views: 298400 },
    socialLinks: {
      instagram: "https://www.instagram.com/uxdesign.cc",
      twitter: "https://twitter.com/uxdesigncc",
      threads: "https://www.threads.net/@uxdesign.cc"
    },
    actions: { addProfile: true }
  },
  {
    id: 3,
    coverImage: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    profileImage: "https://randomuser.me/api/portraits/men/76.jpg",
    profileRingColors: ["#13c2c2", "#52c41a", "#faad14", "#eb2f96"],
    name: "Liam Patel",
    bio: "Frontend Engineer crafting smooth web experiences.",
    stats: { likes: 88400, posts: 910, views: 401200 },
    socialLinks: {
      instagram: "https://www.instagram.com/frontendmasters",
      twitter: "https://twitter.com/frontendmasters",
      threads: "https://www.threads.net/@frontendmasters"
    },
    actions: { addProfile: true }
  },
  {
    id: 4,
    coverImage: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    profileImage: "https://randomuser.me/api/portraits/women/22.jpg",
    profileRingColors: ["#ff7a45", "#36cfc9", "#597ef7", "#b37feb"],
    name: "Sophia Martinez",
    bio: "Visual Designer blending art with technology.",
    stats: { likes: 54000, posts: 403, views: 210800 },
    socialLinks: {
      instagram: "https://www.instagram.com/visualdesigners",
      twitter: "https://twitter.com/visualdesigners",
      threads: "https://www.threads.net/@visualdesigners"
    },
    actions: { addProfile: true }
  },
  {
    id: 5,
    coverImage: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200",
    profileImage: "https://randomuser.me/api/portraits/men/54.jpg",
    profileRingColors: ["#73d13d", "#ffec3d", "#40a9ff", "#ff4d4f"],
    name: "Ethan Brown",
    bio: "Motion Designer who loves micro-interactions.",
    stats: { likes: 46800, posts: 389, views: 187600 },
    socialLinks: {
      instagram: "https://www.instagram.com/motiondesign",
      twitter: "https://twitter.com/motiondesign",
      threads: "https://www.threads.net/@motiondesign"
    },
    actions: { addProfile: true }
  },
  {
    id: 6,
    coverImage: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    profileImage: "https://randomuser.me/api/portraits/women/61.jpg",
    profileRingColors: ["#ff85c0", "#597ef7", "#36cfc9", "#ffa940"],
    name: "Ava Kim",
    bio: "Product Manager turning ideas into products.",
    stats: { likes: 70200, posts: 612, views: 332900 },
    socialLinks: {
      instagram: "https://www.instagram.com/producthunt",
      twitter: "https://twitter.com/producthunt",
      threads: "https://www.threads.net/@producthunt"
    },
    actions: { addProfile: true }
  },
  {
    id: 7,
    coverImage: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200",
    profileImage: "https://randomuser.me/api/portraits/men/18.jpg",
    profileRingColors: ["#52c41a", "#13c2c2", "#1890ff", "#fa541c"],
    name: "Oliver Singh",
    bio: "Full-stack developer building scalable systems.",
    stats: { likes: 95100, posts: 1204, views: 512400 },
    socialLinks: {
      instagram: "https://www.instagram.com/github",
      twitter: "https://twitter.com/github",
      threads: "https://www.threads.net/@github"
    },
    actions: { addProfile: true }
  },
  {
    id: 8,
    coverImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
    profileImage: "https://randomuser.me/api/portraits/women/9.jpg",
    profileRingColors: ["#faad14", "#eb2f96", "#722ed1", "#52c41a"],
    name: "Mia Anderson",
    bio: "Brand Designer shaping memorable identities.",
    stats: { likes: 38900, posts: 276, views: 149300 },
    socialLinks: {
      instagram: "https://www.instagram.com/brandidentity",
      twitter: "https://twitter.com/brandidentity",
      threads: "https://www.threads.net/@brandidentity"
    },
    actions: { addProfile: true }
  },
  {
    id: 9,
    coverImage: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=1200",
    profileImage: "https://randomuser.me/api/portraits/men/67.jpg",
    profileRingColors: ["#40a9ff", "#36cfc9", "#ff7a45", "#9254de"],
    name: "Daniel Rossi",
    bio: "Creative Director with a love for minimalism.",
    stats: { likes: 104300, posts: 1380, views: 690200 },
    socialLinks: {
      instagram: "https://www.instagram.com/creativedirector",
      twitter: "https://twitter.com/creativedir",
      threads: "https://www.threads.net/@creativedirector"
    },
    actions: { addProfile: true }
  },
  {
    id: 10,
    coverImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200",
    profileImage: "https://randomuser.me/api/portraits/women/88.jpg",
    profileRingColors: ["#ff4d4f", "#ffa940", "#73d13d", "#597ef7"],
    name: "Isabella Moore",
    bio: "UI Designer obsessed with pixel perfection.",
    stats: { likes: 57200, posts: 498, views: 261700 },
    socialLinks: {
      instagram: "https://www.instagram.com/uigoodies",
      twitter: "https://twitter.com/uigoodies",
      threads: "https://www.threads.net/@uigoodies"
    },
    actions: { addProfile: true }
  }
];

  return <>
        <div className="body flex justify-center items-center h-screen gap-4 flex-wrap">
          {profileCards.map((elem)=>{
            return <Card {...elem} />
          })}
        </div>
      </>
}

export default App
