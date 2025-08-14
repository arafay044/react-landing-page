import { GiGraduateCap } from "react-icons/gi";
import { CiVideoOn, CiTrophy } from "react-icons/ci";
import { RiRobot2Line } from "react-icons/ri";


const features = [
    {
        step: 1,
        heading: 'ENROLL',
        description: 'Begin your AI educational experience through our streamlined enrollment portal. Discover comprehensive program offerings, select your ideal course, and register with ease. Panaversity is designed to make your first step into AI education simple, transparent, and fully supported.',
        button: 'View Guide',
        color: '#F9972A',
         icon: <GiGraduateCap />,
    },
    {
        step: 2,
        heading: 'LIVE CLASSES',
        description: 'Join engaging real-time virtual classes led by top AI expert instructors through our Zoom-powered platform. Actively participate in discussions, collaborate seamlessly with peers, and experience an immersive, interactive learning environment — all from the convenience of your own space.',
        button: 'View Courses',
        color: '#5980F2',
        icon: <CiVideoOn />,
    },
    {
        step: 3,
        heading: 'LEARNING AGENT',
        description: 'Extend your learning journey beyond the classroom with Panaversity\'s innovative AI-powered Learning Agent. Practice effectively through interactive Q&A, clarify complex concepts instantly, and reinforce your understanding with a personalized AI Agent built for your long-term success.',
        button: 'Try AI Agent',
        color: '#21B472',
        icon: <RiRobot2Line />,
    },
    {
        step: 4,
        heading: 'ASSESSMENT',
        description: 'Assess your growth and confidently showcase your skills through structured evaluations conducted each quarter. Our dedicated quiz portal provides a clear, fair, and supportive environment to measure your academic progress and unlock new opportunities in your educational journey.',
        button: 'Begin Journey',
        color: '#CE53B6',
        icon: <CiTrophy />,
    },


]


export default features