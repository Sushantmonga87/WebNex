import LegalPageLayout, { legalPageScripts } from "../components/LegalPageLayout.jsx";

export const pageTitle = "WebNex | Terms and Conditions";
export const pageDirection = "ltr";
export const bodyClassName = "";
export const htmlClassName = "";
export const pageStylesheets = [];
export const pageScripts = legalPageScripts;

const sections = [
  {
    title: "Using this website",
    paragraphs: [
      "By using the WebNex website, you agree to these terms. Please use the site lawfully and do not disrupt its operation, attempt unauthorized access, or use it to distribute harmful or unlawful material.",
    ],
  },
  {
    title: "Our services",
    paragraphs: [
      "Website content is provided for general information. The scope, price, schedule, deliverables, and other terms for any WebNex project are set out in the separate proposal or written agreement for that project.",
    ],
  },
  {
    title: "Materials you provide",
    paragraphs: [
      "You are responsible for ensuring that you have the right to provide any text, images, data, or other materials you send to us. Any use of those materials in our work will follow the applicable project agreement.",
    ],
  },
  {
    title: "Website content and third-party links",
    paragraphs: [
      "Unless stated otherwise, the WebNex website and its content are owned by WebNex or its licensors. Do not copy or reuse them without permission. Links to third-party websites are provided for convenience; WebNex does not control or endorse their content.",
    ],
  },
  {
    title: "Changes and contact",
    paragraphs: [
      "We may update these terms or website content from time to time. Questions about these terms can be sent to work.webnex@gmail.com.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return <LegalPageLayout title={"Terms and Conditions"} sections={sections} />;
}
