import AllLinks from "@/data/AllLinks";
import PageHead from "@/components/site/PageHead";
import { SOCIALS } from "@/components/site/socials";
import { EMAIL } from "@/components/footer/Footer";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";
import s from "@/components/contact/contact.module.css";

const tileIcon = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

export default function Contact() {
  const [mailbox, domain] = EMAIL.split("@");

  return (
    <>
      <PageHead
        title="Let's talk about your project"
        text="I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision."
      />

      <section className={s.sec} id="contact" aria-label="Contact options">
        <div className={`wrap ${s.grid}`}>
          <aside className={s.info} aria-labelledby="info-title" data-reveal="card">
            <h2 id="info-title">My information</h2>
            <div className={s.row}>
              <span className={s.tile}>
                <svg {...tileIcon}>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </span>
              <div className={s.rowText}>
                <p className={s.label}>Email</p>
                <a className={s.value} href={`mailto:${EMAIL}`}>
                  {mailbox}@<wbr />
                  {domain}
                </a>
              </div>
              <CopyEmail email={EMAIL} />
            </div>
            <div className={s.row}>
              <span className={s.tile}>
                <svg {...tileIcon}>
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              </span>
              <div className={s.rowText}>
                <p className={s.label}>Address</p>
                <p className={s.value}>Kinshasa, Democratic Republic of Congo</p>
              </div>
            </div>
            <div className={s.online}>
              <h3>Find me online</h3>
              <ul className={s.socials}>
                {SOCIALS.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" title={label}>
                      <Icon aria-hidden="true" />
                      <span className="sr">
                        {label} (opens in a new tab)
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className={s.hire}>
              Looking to hire me for a project?{" "}
              <a href={AllLinks.needService} target="_blank" rel="noopener noreferrer">
                Start a project<span className="sr"> (opens in a new tab)</span>
              </a>{" "}
              with a few details about your needs.
            </p>
          </aside>

          <div id="message" className={s.card} data-reveal="card">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
