import { useState } from "react";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Modal } from "@/components/ui/Modal";

type InfoModalType = "docs" | "contact" | "privacy" | "terms" | null;

export function Footer() {
  const [modal, setModal] = useState<InfoModalType>(null);

  const modalContent: Record<Exclude<InfoModalType, null>, { title: string; body: string }> = {
    docs: {
      title: "Brandora AI Documentation",
      body: "Brandora AI follows a structured 7-step marketing workflow: Upload Product → Analyze Product → Configure Campaign → Generate Content → Edit → Save → Export. Complete setup instructions for MySQL, Google Gemini API, and REST endpoints are documented in the project README.",
    },
    contact: {
      title: "Contact Brandora AI",
      body: "Have questions, partnership ideas, or feedback for Brandora AI? Reach out via the repository issue tracker or email support@brandora.ai.",
    },
    privacy: {
      title: "Privacy Policy",
      body: "Brandora AI isolates user accounts with signed JWT authentication, bcrypt password hashing, and strict user-ownership enforcement on every MySQL query. Product images, brand profiles, and campaigns belong solely to the authenticated account owner.",
    },
    terms: {
      title: "Terms of Service",
      body: "AI-generated marketing copy should be reviewed by the brand owner prior to publication. Brandora AI explicitly separates user-provided product facts from visual observations and creative suggestions to prevent unsupported claims.",
    },
  };

  return (
    <footer className="border-t border-[#E9E6F1] dark:border-[#2A2545] bg-white dark:bg-[#11101C]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <BrandLogo />
            <p className="text-sm font-medium text-[#242137] dark:text-white">
              Give Your Brand a Creative Aura.
            </p>
            <p className="text-sm text-[#77738B] dark:text-[#A5A0BD] max-w-md leading-relaxed">
              An AI-powered marketing copilot built for small businesses, online sellers, and
              creators — transforming product visuals and brand memory into structured,
              multi-platform campaigns in seconds.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242137] dark:text-white mb-4">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm text-[#77738B] dark:text-[#A5A0BD]">
              <li>
                <a href="#features" className="hover:text-[#635BFF] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#635BFF] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#campaign-preview" className="hover:text-[#635BFF] transition-colors">
                  Campaign Preview
                </a>
              </li>
              <li>
                <a href="#use-cases" className="hover:text-[#635BFF] transition-colors">
                  Use Cases
                </a>
              </li>
              <li>
                <Link to="/signin" className="hover:text-[#635BFF] transition-colors">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#242137] dark:text-white mb-4">
              Resources & Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-[#77738B] dark:text-[#A5A0BD]">
              <li>
                <button
                  type="button"
                  onClick={() => setModal("docs")}
                  className="hover:text-[#635BFF] transition-colors"
                >
                  Documentation
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModal("contact")}
                  className="hover:text-[#635BFF] transition-colors"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModal("privacy")}
                  className="hover:text-[#635BFF] transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModal("terms")}
                  className="hover:text-[#635BFF] transition-colors"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E9E6F1] dark:border-[#2A2545] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#77738B] dark:text-[#A5A0BD]">
          <p>© {new Date().getFullYear()} Brandora AI. All rights reserved.</p>
          <p>From Product to Powerful Campaign — In Seconds.</p>
        </div>
      </div>

      {modal && (
        <Modal
          open={Boolean(modal)}
          onClose={() => setModal(null)}
          title={modalContent[modal].title}
          size="md"
        >
          <p className="text-sm leading-relaxed text-[#77738B] dark:text-[#B8B3CF]">
            {modalContent[modal].body}
          </p>
        </Modal>
      )}
    </footer>
  );
}
