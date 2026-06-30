import { DashboardOutlined } from "@ant-design/icons";
import DashboardPage from "../pages/dashboard/DashboardPage";
import UserManagementPage from "../pages/user/UserManagementPage";
import { VscCalendar } from "react-icons/vsc";
import EventPage from "../pages/event";
import ClubPage from "../pages/club";
import { WiTime4 } from "react-icons/wi";
import MembershipApplicationPage from "../pages/membership-application";
import { SiReacthookform } from "react-icons/si";
import { HiOutlineUsers } from "react-icons/hi2";
import { FaQuestion, FaRegNewspaper } from "react-icons/fa6";
import StoriesPage from "../pages/stories";
import { MdOutlineDomainAdd, MdOutlinePrivacyTip } from "react-icons/md";
import SponsorPage from "../pages/sponsor";
import OfferCategoryPage from "../pages/OfferCategoryPage";
import { CiBoxList, CiCircleInfo, CiSettings } from "react-icons/ci";
import { BiMessageSquareError, BiSolidOffer } from "react-icons/bi";
import ExclusiveOfferPage from "../pages/ExclusiveOfferPage";
import AboutPage from "../pages/settings/AboutPage";
import PrivacyPolicyPage from "../pages/settings/PrivacyPolicyPage";
import TermsAndConditionPage from "../pages/settings/TermsAndConditionPage";
import { LuBookUser } from 'react-icons/lu';
import { BsListCheck } from "react-icons/bs";
import { CgMenuBoxed } from "react-icons/cg";
import MemberShipFeaturesPage from "../pages/memberships/MemberShipFeaturesPage";
import MemberShipPlanPage from "../pages/memberships/MemberShipPlanPage";
import FaqPage from "../pages/settings/FaqPage";
import ContactFormPage from "../pages/ContactFormPage";
import { RiFileList3Line, RiMailSendLine } from "react-icons/ri";
import EventRegistrationPage from "../component/event-registration";
import ContactUsPage from "../pages/settings/ContactUsPage";
import { IoCallOutline } from "react-icons/io5";
import PartnerShipApplicationPage from "../pages/partnership-application";
import ContactInfo from "../component/contact-info";
import { TiMessage } from "react-icons/ti";
import Feedback from "../component/feedback";


export const MENU_CONFIG = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: <DashboardOutlined />,
    element: <DashboardPage />,
    path: '/',
  },
  {
    key: 'membership-application',
    label: 'Member Requests',
    icon: <SiReacthookform />,
    element: <MembershipApplicationPage />,
    path: '/membership-application',
  },
  {
    key: 'partnership-application',
    label: 'Partner Requests',
    icon: <LuBookUser />,
    element: <PartnerShipApplicationPage />,
    path: '/partnership-application',
  },
  {
    key: 'user-management',
    label: 'User Management',
    icon: <HiOutlineUsers />,
    element: <UserManagementPage />,
    path: '/users',
  },
  {
    key: 'contact-from',
    label: 'Application Form',
    icon: <RiMailSendLine />,
    element: <ContactFormPage />,
    path: '/user/contact-from',
  },
  {
    key: 'event',
    label: 'Event',
    icon: <VscCalendar />,
    element: <EventPage />,
    path: '/event',
  },
  {
    key: 'event-registration',
    label: 'Event Registrations',
    icon: <RiFileList3Line />,
    element: <EventRegistrationPage />,
    path: '/event-registration',
  },
  {
    key: 'club',
    label: 'Club',
    icon: <WiTime4 />,
    element: <ClubPage />,
    path: '/club',
  },
  {
    key: 'stories',
    label: 'Stories',
    icon: <FaRegNewspaper />,
    element: <StoriesPage />,
    path: '/stories',
  },
  {
    key: 'sponsors',
    label: 'Sponsors',
    icon: <MdOutlineDomainAdd />,
    element: <SponsorPage />,
    path: '/sponsors',
  },
  {
    key: 'offer-category',
    label: 'Offer Categories',
    icon: <CiBoxList />,
    element: <OfferCategoryPage />,
    path: '/offer-categories',
  },
  {
    key: 'offer',
    label: 'Exclusive Offer',
    icon: <BiSolidOffer />,
    element: <ExclusiveOfferPage />,
    path: '/offer',
  },

  {
    key: 'contact-info',     // make the key unique among all menu items
    label: 'Contacts',
    icon: <IoCallOutline />,
    element: <ContactInfo />,
    path: '/contacts',
  },
  {
    key:"feedback",
    label:"Feedback",
    icon:<TiMessage />,
    element:<Feedback />,
    path:"/feedback"
  },
  {
    key: 'memberships',
    label: 'Memberships',
    icon: <LuBookUser />,
    children: [

      {
        key: 'membership-Plans',     // make the key unique among all menu items
        label: 'Plans',
        icon: <CgMenuBoxed />,
        element: <MemberShipPlanPage />,
        path: '/settings/membership-pans',
      },
      {
        key: 'membership-features',     // make the key unique among all menu items
        label: 'Features',
        icon: <BsListCheck />,
        element: <MemberShipFeaturesPage />,
        path: '/settings/membership-features',
      },
    ]
  },
  {
    key: 'settings',
    label: 'Settings',
    icon: <CiSettings />,
    children: [
      {
        key: 'contact-us',     // make the key unique among all menu items
        label: 'Contact Us',
        icon: <IoCallOutline />,
        element: <ContactUsPage />,
        path: '/settings/contact-us',
      },
      {
        key: 'settings-faq',     // make the key unique among all menu items
        label: 'Faq',
        icon: <FaQuestion />,
        element: <FaqPage />,
        path: '/settings/faq',
      },
      {
        key: 'settings-about',     // make the key unique among all menu items
        label: 'About',
        icon: <CiCircleInfo />,
        element: <AboutPage />,
        path: '/settings/about',
      },
      {
        key: 'privacy-policy',     // make the key unique among all menu items
        label: 'Privacy Policy',
        icon: <MdOutlinePrivacyTip />,
        element: <PrivacyPolicyPage />,
        path: '/settings/privacy-policy',
      },
      {
        key: 'terms-and-conditions',     // make the key unique among all menu items
        label: 'Terms & Conditions',
        icon: <BiMessageSquareError />,
        element: <TermsAndConditionPage />,
        path: '/settings/terms-and-conditions',
      },
    ]
  }
]