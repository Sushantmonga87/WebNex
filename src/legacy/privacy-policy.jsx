import LegalPageLayout, { legalPageScripts } from "../components/LegalPageLayout.jsx";

export const pageTitle = "WebNex | Privacy Policy";
export const pageDirection = "ltr";
export const bodyClassName = "";
export const htmlClassName = "";
export const pageStylesheets = [];
export const pageScripts = legalPageScripts;

const sections = [
  {
    title: "Information you provide",
    paragraphs: [
      "When you contact WebNex or submit a form, we may receive the information you enter, such as your name, email address, phone number, and message. The fields vary depending on the form.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: [
      "We use information you provide to respond to questions, discuss requested services, and communicate with you about your inquiry or project.",
    ],
  },
  {
    title: "Sharing and retention",
    paragraphs: [
      "We do not sell your personal information. We may use service providers to help receive and respond to communications, or disclose information when required by law. We keep information only for as long as needed for these purposes or to meet legal obligations.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You can contact us to ask about, correct, or request deletion of information you have provided. Some information may need to be retained where required by law.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update this policy as our practices or services change. For privacy questions, contact work.webnex@gmail.com.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return <LegalPageLayout title={"Privacy Policy"} sections={sections} />;
}
