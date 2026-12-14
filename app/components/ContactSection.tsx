import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { siteConfig } from "../site-config";
import ArcadeSprite from "./ArcadeSprite";
import { EmailAction, LocalTime } from "./ContactTools";
import styles from "./ContactSection.module.css";

const profiles = [
  ["github", "GitHub"],
  ["linkedin", "LinkedIn"],
  ["facebook", "Facebook"],
] as const;

export default function ContactSection() {
  return (
    <section className={`section contact ${styles.section}`} id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className={`contact-copy ${styles.content}`}>
          <p className={styles.availability}>Open to opportunities</p>
          <h2 id="contact-title">
            Say <span>hello.</span>
            <ArcadeSprite variant="message" />
          </h2>
          <p className={styles.intro}>
            Have a project in mind, a role to share, or a question about my work? I’d love to hear from you.
          </p>
          <address className={styles.actions}>
            <EmailAction email={siteConfig.email} />
            <a className={styles.phone} href={`tel:${siteConfig.telephone}`}>
              <Phone aria-hidden="true" /> +63 969 445 1271
            </a>
          </address>
          <ul className={styles.profiles} aria-label="Social profiles">
            {profiles.map(([key, label]) => (
              <li key={key}>
                <a href={siteConfig.socialLinks[key]} target="_blank" rel="noreferrer">
                  <Image src={`/${key}.png`} alt="" width={20} height={20} />
                  {label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.scene}>
        <Image src="/contact-sunset.webp" alt="" width={1672} height={941} />
        <ArcadeSprite variant="confession" />
        <p className={styles.location}>
          <MapPin aria-hidden="true" /> {siteConfig.location}
          <LocalTime />
        </p>
      </div>
    </section>
  );
}
