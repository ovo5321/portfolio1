import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Gamepad2, Smartphone, Luggage } from "lucide-react";
import { Background } from "./components/Background";
import { Modal } from "./components/Modal";
import { CustomCursor } from "./components/CustomCursor";
import { Section, Activity, PlanningItem, MotionGraphic, DesignProject } from "./types";

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const ACTIVITIES: Activity[] = [
  { 
    title: "동아리 ‘시도’", 
    description: "기획 / 디자인", 
    detailDescription: "대학생 동아리 '시도'의 기획팀으로, 뮤지컬 〈유앤잇〉 공연의 전반적인 기획과 운영을 담당했습니다. 현장 매니지먼트부터 관객 리서치까지 폭넓은 실무 경험을 쌓았습니다.",
    image: "z/sido.png",
    instagramHandle: "@project.sido"
  },
  { 
    title: "매거진 ‘AIOID’", 
    description: "기획 / 글 / 디자인",
    detailDescription: `아날로그와 디지털의 결계에서 유의미함을 탐색하는 인스타그램 매거진 'AIOID'의 에디터로서, 
    매거진의 기획과 글 작성, 그리고 디자인을 담당했습니다.`,
    image: "z/aioid_badge.png",
    instagramHandle: "@aioid.mag"
  },
];

const PLANNING_ITEMS: PlanningItem[] = [
  { id: "1", title: "게임 〈사람은 무엇으로 사는가〉", description: "톨스토이의 소설 ⌜사람은 무엇으로 사는가⌟를 바탕으로 한 어드벤처 게임 기획안입니다.", image: "https://picsum.photos/seed/tolstoy/800/600", pdfUrl: "https://drive.google.com/file/d/1OPUz-AX-cYFFSxvKEmPHGejEJeUTGMHT/preview" },
  { id: "2", title: "웹툰 〈궁, 이공이 되어라〉", description: "제주 무가 ⌜이공본풀이⌟를 기반으로 한 웹툰 기획안입니다.", image: "https://picsum.photos/seed/myth/800/600", pdfUrl: "https://drive.google.com/file/d/1UaEMAUDl43q8zgTJcK3GIIDs_Oy8XVhb/preview" },
  { id: "3", title: "관광 콘텐츠 〈Going K-Food〉", description: "K-POP 아이돌 그룹 '세븐틴'의 예능 콘텐츠 'GOING SEVENTEEN'을 활용해 외국인을 대상으로 한식 문화를 경험하게 하고자 하는 관광 콘텐츠 기획안입니다.", image: "https://picsum.photos/seed/game/800/600", pdfUrl: "https://drive.google.com/file/d/1XZQAI675JAKUlOhbIh3f3ttbUSgYbHy-/preview" },
];

const MOTION_GRAPHICS: MotionGraphic[] = [
  { title: "동화 애니메이션 〈고양이 깜보〉", type: "2D Animation", videoUrl: "https://www.youtube.com/embed/lwpDpfP09P4" },
  { title: "키네틱 타이포그래피 〈BOYNEXTDOOR - lifeiscool〉", type: "Kinetic Typography", videoUrl: "https://www.youtube.com/embed/hgepTUc8k80" },
  { title: "뮤지컬 타이틀 시퀀스 〈DEAR EVAN HANSEN〉", type: "3D + 2D Mixed Media", videoUrl: "https://www.youtube.com/embed/IoZSL--dCA4" },
];

const DESIGN_PROJECTS: DesignProject[] = [
  { title: "카페 현수막 디자인", imageUrl: "z/디자인 1.png" },
  { title: "카페 포스터 디자인", imageUrl: "z/디자인2.png" },
  { title: "개인 프로젝트 작업", imageUrl: "z/디자인3.png" },
  { title: "개인 프로젝트 작업", imageUrl: "z/디자인4.png" },
  { title: "개인 프로젝트 작업", imageUrl: "z/디자인6.png" },
  { title: "개인 프로젝트 작업", imageUrl: "z/디자인7.png" },
];

interface SkillItem {
  name: string;
  value: number;
  color: string;
  icon: string;
}

const SKILLS: SkillItem[] = [
  { name: "Photoshop", value: 80, color: "#4895EF", icon: "https://img.icons8.com/color/48/adobe-photoshop.png" }, // Blue
  { name: "Illustrator", value: 80, color: "#4CC9FE", icon: "https://img.icons8.com/color/48/adobe-illustrator.png" }, // Light Blue
  { name: "After Effects", value: 70, color: "#4361EE", icon: "https://img.icons8.com/color/48/adobe-after-effects.png" }, // Royal Blue
  { name: "Premiere Pro", value: 70, color: "#4EA8DE", icon: "https://img.icons8.com/color/48/adobe-premiere-pro.png" }, // Sky Blue
];

const SkillBar = ({ skill, index }: { skill: SkillItem, index: number, key?: React.Key }) => {
  return (
    <div className="flex items-center gap-4 w-full group">
      <div className="w-6 h-6 flex-shrink-0 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500">
        <img src={skill.icon} alt={skill.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
      </div>
      <div className="flex-grow h-1.5 bg-[#EEEEEE] rounded-full overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.value}%` }}
          transition={{ duration: 2, delay: 0.3 + index * 0.1, ease: "easeInOut" }}
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ backgroundColor: skill.color }}
        />
      </div>
    </div>
  );
};

const HighlighterName = () => {
  const [highlightWidth, setHighlightWidth] = useState(0);
  const containerRef = React.useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    setHighlightWidth(Math.max(0, Math.min(x, rect.width)));
  };

  const handleMouseLeave = () => {
    setHighlightWidth(0);
  };

  return (
    <span 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative inline-block font-bold text-black italic cursor-default pl-1 pr-4"
    >
      <motion.span 
        className="absolute top-1/2 -translate-y-1/2 left-0 h-[110%] z-[-1] rounded-md"
        style={{ backgroundColor: "#4EA8DE99" }}
        initial={false}
        animate={{ width: highlightWidth }}
        transition={{ type: "spring", bounce: 0, duration: 0.1 }}
      />
      기획자 이서윤
    </span>
  );
};


const NavButton = ({ label, imagePath, onClick, className }: { 
  label: string; 
  imagePath: string;
  onClick: () => void;
  className?: string; // For absolute positioning
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-3 group cursor-pointer animate-wiggle-hover ${className}`}
    >
      <div className="relative">
        {/* Replace this button image */}
        <img 
          src={imagePath} 
          alt={label} 
          className="w-20 h-20 md:w-28 md:h-28 object-contain button-img-shadow transition-transform transition-duration-300" 
          referrerPolicy="no-referrer"
        />
      </div>
      <span className="text-[10px] md:text-xs font-bold text-gray-400 group-hover:text-gray-900 transition-colors uppercase tracking-[0.3em]">{label}</span>
    </motion.button>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>(null);
  const [selectedPlan, setSelectedPlan] = useState<PlanningItem | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<DesignProject | null>(null);

  const handleCloseModal = () => {
    setActiveSection(null);
    setSelectedPlan(null);
    setSelectedActivity(null);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col md:flex-row items-center p-8 md:p-24 overflow-hidden bg-white">
      <CustomCursor />
      <Background />

      <motion.main
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center md:items-start justify-between gap-12"
      >
        {/* Left Side: Main Title */}
        <div className="text-left space-y-4 md:w-1/2">
          <p className="text-sm md:text-base text-gray-300 font-medium tracking-widest uppercase">
            Portfolio Space
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-tight text-gray-900 leading-[1.2]">
            안녕하세요. <br />
            <HighlighterName /> 입니다.
          </h1>
          
          {/* Fabric Skill Section */}
          <div className="pt-12 space-y-4 max-w-sm">
            <h4 className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.3em]">Tool Skill</h4>
            {SKILLS.map((skill, idx) => (
              <SkillBar key={idx} skill={skill} index={idx} />
            ))}
          </div>

          <div className="w-16 h-[1px] bg-gray-200 mt-12" />
        </div>

        {/* Right Side: Scattered Buttons */}
        <div className="relative w-full md:w-1/2 h-[400px] md:h-[600px] flex items-center justify-center">
          {/* Button: About */}
          <NavButton 
            label="About" 
            imagePath="z/단추5.png" // Replace with: /assets/buttons/about.png
            onClick={() => setActiveSection("About")} 
            className="md:absolute md:top-[10%] md:left-[20%]"
          />
          {/* Button: Activities */}
          <NavButton 
            label="Activities" 
            imagePath="z/단추2.png" // Replace with: /assets/buttons/activities.png
            onClick={() => setActiveSection("Activities")} 
            className="md:absolute md:top-[40%] md:left-[5%]"
          />
          {/* Button: 콘텐츠 기획안 */}
          <NavButton 
            label="Plan" 
            imagePath="z/단추3.png" // Replace with: /assets/buttons/plan.png
            onClick={() => setActiveSection("콘텐츠 기획안")} 
            className="md:absolute md:top-[15%] md:right-[15%]"
          />
          {/* Button: 모션그래픽 */}
          <NavButton 
            label="Motion" 
            imagePath="z/단추4.png" // Replace with: /assets/buttons/motion.png
            onClick={() => setActiveSection("모션그래픽")} 
            className="md:absolute md:bottom-[20%] md:right-[5%]"
          />
          {/* Button: 디자인 */}
          <NavButton 
            label="Design" 
            imagePath="z/단추6.png" // Replace with: /assets/buttons/design.png
            onClick={() => setActiveSection("디자인")} 
            className="md:absolute md:bottom-[10%] md:left-[35%]"
          />
        </div>
      </motion.main>

      {/* Fixed Bottom Left Contact */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 left-8 md:bottom-12 md:left-12 z-30 flex flex-col items-start gap-1"
      >
        <p className="text-[9px] font-bold text-gray-200 uppercase tracking-[0.3em]">Direct Contact</p>
        <a 
          href="mailto:ovopip532@gmail.com"
          className="text-sm md:text-base font-medium text-gray-500 hover:text-[#4895EF] hover:underline underline-offset-4 decoration-1 decoration-[#4895EF] transition-all"
        >
          ovopip532@gmail.com
        </a>
      </motion.div>

      {/* Sections rendering inside Clean Modals */}
      <Modal isOpen={activeSection === "About"} onClose={handleCloseModal} title="About Me">
        <div className="space-y-8 py-4">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="w-92 h-72 flex items-center justify-center shrink-0">
               {/* Replace this button image */}
               <img src="z/me.jpeg" alt="About" className="w-full h-full object-contain button-img-shadow" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-6 text-left pt-4">
              <div className="space-y-2">
                <p className="text-sm text-gray-400 font-medium tracking-[0.2em]">2003. 06. 28</p>
                <h3 className="text-4xl font-light text-gray-800 tracking-tight">
                  LEE SEOYUN
                </h3>
                <p className="text-1xl text-gray-800 font-medium tracking-[0.2em]">이서윤</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <section className="space-y-6 text-left">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-widest border-b border-gray-50 pb-2">Education</h4>
              <ul className="space-y-6">
                <li>
                  <h5 className="text-lg font-medium text-gray-700">남양고등학교</h5>
                  <p className="text-gray-400">졸업</p>
                </li>
                <li>
                  <h5 className="text-lg font-medium text-gray-700">한성대학교</h5>
                  <p className="text-gray-400">문학문화콘텐츠학과 재학 중</p>
                </li>
              </ul>
            </section>
            
            <section className="space-y-6 text-left">
              <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-widest border-b border-gray-50 pb-2">Vision</h4>
              <p className="text-gray-500 leading-relaxed font-light italic">
                "타인의 이야기를 통해 세상을 이해하고, <br />
                누구나 닿을 수 있는 콘텐츠를 기획합니다."
              </p>
            </section>
          </div>
        </div>
      </Modal>

      <Modal isOpen={activeSection === "Activities"} onClose={handleCloseModal} title="Recent Activities">
        {selectedActivity ? (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto py-4">
            <button 
              onClick={() => setSelectedActivity(null)}
              className="px-6 py-2 rounded-full bg-gray-50 text-gray-400 hover:text-gray-800 hover:bg-white transition-all text-sm font-medium border border-gray-100 shadow-sm"
            >
              ← Back to Activities
            </button>
            <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-2">
              <img src={selectedActivity.image} alt={selectedActivity.title} className="w-full h-full object-cover rounded-[2rem]" referrerPolicy="no-referrer" />
            </div>
            <div className="space-y-6 text-left px-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h3 className="text-4xl font-semibold text-gray-800">{selectedActivity.title}</h3>
                {selectedActivity.instagramHandle && (
                  <a 
                    href={`https://instagram.com/${selectedActivity.instagramHandle.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white rounded-2xl text-sm font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all w-fit"
                  >
                    <span>Instagram</span>
                    <span className="opacity-70">{selectedActivity.instagramHandle}</span>
                  </a>
                )}
              </div>
              <p className="text-xl text-gray-500 font-light leading-relaxed whitespace-pre-line">{selectedActivity.detailDescription || selectedActivity.description}</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4 px-2">
            {ACTIVITIES.map((activity, idx) => (
              <motion.button
                key={idx}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedActivity(activity)}
                className="text-left bg-gray-50/50 p-10 rounded-3xl border border-white space-y-4 hover:bg-white hover:shadow-lg transition-all duration-500 group"
              >
                <div className="flex justify-between items-start">
                  <h3 className="text-2xl font-semibold text-gray-800 group-hover:text-blue-500 transition-colors">{activity.title}</h3>
                  <span className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                </div>
                <p className="text-gray-400 text-lg font-light leading-relaxed">{activity.description}</p>
              </motion.button>
            ))}
          </div>
        )}
      </Modal>

      <Modal isOpen={activeSection === "콘텐츠 기획안"} onClose={handleCloseModal} title="콘텐츠 기획안">
        {selectedPlan ? (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto">
            <button 
              onClick={() => setSelectedPlan(null)}
              className="px-6 py-2 rounded-full bg-gray-50 text-gray-400 hover:text-gray-800 hover:bg-white transition-all text-sm font-medium border border-gray-100 shadow-sm"
            >
              ← Back to List
            </button>
            
            <div className="space-y-4 text-left px-4">
              <h3 className="text-4xl font-semibold text-gray-800">{selectedPlan.title}</h3>
              <p className="text-xl text-gray-400 font-light leading-relaxed">{selectedPlan.description}</p>
            </div>

            {selectedPlan.pdfUrl ? (
              <div className="w-full h-[600px] rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border-8 border-black">
                <iframe
                  src={`${selectedPlan.pdfUrl}#toolbar=0`}
                  className="w-full h-full rounded-[1.5rem]"
                  title="PDF Viewer"
                ></iframe>
              </div>
            ) : (
              <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden shadow-2xl bg-white p-2">
                <img src={selectedPlan.image} alt={selectedPlan.title} className="w-full h-full object-cover rounded-[2rem]" referrerPolicy="no-referrer" />
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 py-2 max-w-3xl mx-auto">
            {PLANNING_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedPlan(item)}
                className="w-full bg-white p-8 flex items-center justify-between rounded-3xl border border-gray-50 hover:border-blue-100 hover:shadow-md transition-all group"
              >
                <div className="text-left flex items-center gap-6">
                <div className="w-12 h-12 flex items-center justify-center bg-blue-50 rounded-2xl group-hover:bg-blue-100 transition-colors">
                  {item.title.includes("게임") && <Gamepad2 className="w-6 h-6 text-blue-500" />}
                  {item.title.includes("웹툰") && <Smartphone className="w-6 h-6 text-blue-500" />}
                  {item.title.includes("관광") && <Luggage className="w-6 h-6 text-blue-500" />}
                </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-700 group-hover:text-blue-500 transition-colors uppercase tracking-tight">{item.title}</h3>
                    <p className="text-gray-400 text-sm font-light uppercase tracking-widest mt-1">Project Portfolio</p>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                  <span className="text-gray-400">→</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </Modal>

      <Modal isOpen={activeSection === "모션그래픽"} onClose={handleCloseModal} title="Motion Graphics">
        <div className="grid grid-cols-1 gap-16 py-4 max-w-4xl mx-auto">
          {MOTION_GRAPHICS.map((video, idx) => (
            <div key={idx} className="space-y-6">
              <div className="aspect-video w-full rounded-[2.5rem] overflow-hidden bg-white shadow-2xl border-8 border-white">
                <iframe
                  width="100%"
                  height="100%"
                  src={video.videoUrl}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-[2rem]"
                ></iframe>
              </div>
              <div className="flex items-center justify-between px-6">
                <h3 className="text-2xl font-semibold text-gray-800">{video.title}</h3>
                <span className="px-4 py-1.5 rounded-full bg-gray-50 text-[10px] font-bold text-gray-300 tracking-[0.2em] uppercase">
                  {video.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Modal>

      <Modal isOpen={activeSection === "디자인"} onClose={handleCloseModal} title="Visual Design">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 py-4">
          {DESIGN_PROJECTS.map((project, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedDesign(project)}
              className="aspect-square rounded-[2.5rem] overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-700 relative group border-4 border-white cursor-zoom-in"
            >
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 flex flex-col justify-end p-8">
                <p className="text-gray-800 font-semibold uppercase tracking-widest text-xs">{project.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Modal>

      {/* Design Image Lightbox */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDesign(null)}
            className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-3xl flex items-center justify-center p-8 md:p-24 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-7xl w-full h-full flex flex-col items-center justify-center gap-12"
            >
              <div className="absolute top-0 right-0 p-4">
                <button className="text-gray-300 hover:text-gray-800 transition-colors text-sm font-medium uppercase tracking-widest">Close [×]</button>
              </div>
              <img 
                src={selectedDesign.imageUrl} 
                alt={selectedDesign.title} 
                className="w-full h-full object-contain drop-shadow-2xl rounded-3xl" 
                referrerPolicy="no-referrer"
              />
              <div className="text-center space-y-2">
                <h3 className="text-3xl font-light text-gray-800 tracking-tight">{selectedDesign.title}</h3>
                <p className="text-sm font-bold text-gray-300 uppercase tracking-[0.3em]">Full Size View</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

