const members = [
  { 
    id: 1, 
    name: "WE WANT", 
    profileImgs: [
      "images/leo1.jpeg", 
      "images/leo2.jpeg", 
      "images/leo3.jpeg" 
    ], 
    detailImg: "images/leo-pro1.jpeg", 
    bio: "리오가 생각한 리오의 이미지는 이 곳에서는 약간 개그(?) 담당." 
  },
  { 
    id: 2, 
    name: "LEE LEO'S", 
    profileImgs: [
      "images/leo4.jpeg", 
      "images/leo5.jpeg" 
    ], 
    detailImg: "images/leo-pro2.jpeg", 
    bio: "리오가 연습하며 생긴 습관은 아직은 특별한 습관이나 루틴은 없는 것 같습니다" 
  },
  { 
    id: 3, 
    name: "DEBUT", 
    profileImgs: [
      "images/leo6.jpeg", 
      "images/leo7.jpeg"
    ], 
    detailImg: "images/leo-pro3.jpeg", 
    bio: "리오가 도전하고 싶은 무대 컨셉은 개성이 드러나는 센 컨셉 도전 해보고 싶습니다!" 
  },
  { 
    id: 4, 
    name: "崔立于", 
    profileImgs: [
      "images/leo8.jpeg", 
      "images/leo9.jpeg"
    ], 
    detailImg: "images/leo-pro4.jpeg", 
    bio: "리오의 최대 강점은 음색..?!" 
  },
  { 
    id: 5, 
    name: "이리오", 
    profileImgs: [
      "images/leo10.jpeg", 
      "images/leo11.jpeg"
    ], 
    detailImg: "images/leo-pro5.jpeg", 
    bio: "데뷔하겠습니다!!" 
  },
  { 
    id: 6, 
    name: "LEE LEO", 
    profileImgs: [
      "images/leo12.jpeg", 
      "images/leo13.jpeg" 
    ], 
    detailImg: "images/leo-pro6.jpeg", 
    bio: "과거 지원서 쓰던 리오에게 한마디 이 곳에 오길 너무 잘한 것 같다!" 
  },
  { 
    id: 7, 
    name: "#료양이🐾", 
    profileImgs: [
      "images/leo14.jpeg", 
      "images/leo15.jpeg"
    ], 
    detailImg: "images/leo-pro7.jpeg", 
    bio: "지금 리오에게 힘이 되는 한마디는 지금은 힘들어도 나중에는 꼭 웃으며 지낼거야! 끝까지 힘내자!" 
  },
  { 
    id: 8, 
    name: "#디저트냠냠", 
    profileImgs: [
      "images/leo16.jpeg", 
      "images/leo17.jpeg"
    ], 
    detailImg: "images/leo-pro8.jpeg", 
    bio: "미래 파이널을 앞둔 리오에게 한마디 지금까지 해온 노력들 잊지말고 응원해주시는 분들을 위해서 파이팅 넘치는 모습 보여드리자" 
  },
  { 
    id: 9, 
    name: "#무대를 찢으리오!", 
    profileImgs: [
      "images/leo18.jpeg", 
      "images/leo19.jpeg"
    ], 
    detailImg: "images/leo-pro9.jpeg", 
    bio: "언제나 진정성 있는 모습을 보여드리는 사람이고 싶습니다." 
  }
];

// 스크롤 등장 훅
function useScrollAnimation() {
  const [visible, setVisible] = React.useState(false);
  const ref = React.useRef();

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if(ref.current) observer.unobserve(ref.current); };
  }, []);

  return [ref, visible];
}

// 카드
function MemberCard({ member, onClick }) {
  const [ref, visible] = useScrollAnimation();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (!member.profileImgs || member.profileImgs.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % member.profileImgs.length);
    }, 3000); // 3초마다 변경
    return () => clearInterval(interval);
  }, [member.profileImgs.length]);

  return React.createElement(
    "div",
    {
      ref: ref,
      className: `bg-white rounded-lg shadow-md p-4 sm:p-6 text-center cursor-pointer transform transition duration-500 ${
        visible ? "animate-fadeInUp" : "opacity-0"
      }`,
      onClick: () => onClick(member)
    },
    React.createElement("img", {
      src: member.profileImgs[index],
      alt: member.name,
      loading: "lazy",
      className: "w-52 h-72 mx-auto rounded-lg object-cover transition duration-700 ease-in-out"
    }),
    React.createElement("h2", {
      className: "text-lg sm:text-xl font-semibold mt-2",
      style: { fontFamily: "Sequel100Black, sans-serif" }
    }, member.name)
  );
}

// SNS 아이콘 섹션
function SocialSection() {
  const [ref, visible] = useScrollAnimation();
  return React.createElement(
    "div",
    { ref: ref, className: `mt-12 flex justify-center space-x-6 opacity-0 transform translate-y-10 transition duration-700 ${visible ? "opacity-100 translate-y-0" : ""}` },
    React.createElement("a", { href: "https://youtube.com/@boysplanet.official?si=uWoML6FSkZG1qDg1", target: "_blank", rel: "noopener noreferrer" },
      React.createElement("img", { src: "images/youtube.png", alt: "YouTube", className: "w-8 h-8 sm:w-10 sm:h-10 hover:scale-125 transition transform duration-300" })
    ),
    React.createElement("a", { href: "https://www.instagram.com/boysplanet.official?igsh=MXJpYzVjeGljdzVyeg==", target: "_blank", rel: "noopener noreferrer" },
      React.createElement("img", { src: "images/instagram.png", alt: "Instagram", className: "w-8 h-8 sm:w-10 sm:h-10 hover:scale-125 transition transform duration-300" })
    ),
    React.createElement("a", { href: "https://x.com/_mnetboysplanet?s=21", target: "_blank", rel: "noopener noreferrer" },
      React.createElement("img", { src: "images/x.png", alt: "X", className: "w-8 h-8 sm:w-10 sm:h-10 hover:scale-125 transition transform duration-300" })
    )
  );
}

// 메인 앱
function App() {
  const [selectedMember, setSelectedMember] = React.useState(null);
  const handleCloseModal = () => setSelectedMember(null);

  return React.createElement(
    "div",
    { className: "container mx-auto p-4" },

    // 제목 (왼쪽 상단 고정)
    React.createElement("h1", {
      className: "text-2xl sm:text-3xl font-bold mb-6 fixed top-4 left-4 z-50",
      style: { fontFamily: "Sequel100Black, sans-serif" }
    }, "LEE LEO"),

    // 카드 그리드
    React.createElement(
      "div",
      { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16" },
      members.map(member =>
        React.createElement(MemberCard, { key: member.id, member: member, onClick: setSelectedMember })
      )
    ),

    React.createElement(SocialSection),

    // 모달
selectedMember &&
React.createElement("div", {
  className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
  onClick: handleCloseModal
},
  React.createElement("div", {
    className: "bg-white p-6 rounded-lg w-11/12 max-w-md relative animate-fadeInModal",
    onClick: e => e.stopPropagation()
  },
    React.createElement("button", { className: "absolute top-2 right-2 text-gray-500", onClick: handleCloseModal }, "X"),
    React.createElement("img", { src: selectedMember.detailImg, alt: selectedMember.name, className: "w-full h-72 mx-auto rounded-lg object-cover" }),
    React.createElement("h2", {
      className: "text-2xl sm:text-3xl font-bold mt-4 text-center",
      style: { fontFamily: "Sequel100Black, sans-serif" }
    }, selectedMember.name),
    React.createElement("p", { className: "mt-2 text-gray-600 text-center text-sm sm:text-base" }, selectedMember.bio)
  )
)
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
