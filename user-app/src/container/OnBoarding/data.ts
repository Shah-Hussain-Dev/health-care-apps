import { LOTTIE } from "assets/lottifies";
import { Colors } from "configs";
import { IMAGE } from "images/Image";
import { responsiveHeight, responsiveWidth } from "react-native-responsive-dimensions";

type onboarding = {
    title: String,
    desc: String,
    img: String,
    gradient?: string[],
    iconColor?: string,
    features?: string[]
}

export const onboardingData = [
    {
        title: "Digital Wellness Report",
        desc: `Your comprehensive health overview with secure medical records, accessible anytime, anywhere.`,
        img: IMAGE.onboarding1,
        height: responsiveHeight(45),
        width: responsiveWidth(85),
        color: Colors.primary,
        gradient: ['#4A90E2', '#357ABD'],
        iconColor:Colors.primary,
        features: ['Secure Storage', 'Real-time Access', 'Complete History']
    },
    {
        title: "Smart Health Assessment",
        desc: `Understand your health better with detailed assessments and insights to guide your wellness journey`,
        img: IMAGE.healthAssessment,
        height: responsiveHeight(45),
        width: responsiveWidth(85),
        color: Colors.primary,
        gradient: ['#50C878', '#3A9B5C'],
        iconColor: Colors.primary,
        features: ['Health Analysis', 'Custom Insights', 'Progress Tracking']
    },
    {
        title: "Personalized Health Hub",
        desc: `Curated health content, expert tips, and community insights tailored to your unique health profile.`,
        img: IMAGE.healthInterest,
        height: responsiveHeight(45),
        width: responsiveWidth(85),
        color: Colors.primary,
        gradient: ['#FF6B9D', '#E55A87'],
        iconColor: Colors.primary,
        features: ['Expert Content', 'Community Support', 'Personal Feed']
    }
];

// Additional onboarding features for future expansion
export const additionalFeatures = [
    {
        title: "Instant Teleconsultation",
        desc: `Connect with certified healthcare professionals instantly through secure video consultations.`,
        img: IMAGE.onboarding3,
        gradient: ['#9B59B6', '#8E44AD'],
        iconColor: '#9B59B6',
        features: ['24/7 Available', 'Certified Doctors', 'Secure Sessions']
    },
    {
        title: "Smart Prescriptions",
        desc: `Digital prescriptions with medication reminders and pharmacy integration for seamless healthcare.`,
        img: IMAGE.onboarding4,
        gradient: ['#F39C12', '#E67E22'],
        iconColor: '#F39C12',
        features: ['Digital Rx', 'Reminders', 'Pharmacy Connect']
    }
];