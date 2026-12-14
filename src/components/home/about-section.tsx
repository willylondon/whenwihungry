import Image from "next/image";
import Link from "next/link";

/** The anonymous critic, introduced with the one photo that never shows the face. */
export function AboutSection() {
  return <section className="section" aria-labelledby="critic-heading">
    <div className="container critic-split">
      <div className="critic-photo">
        <Image src="/critic-avatar.png" alt="The critic in a bucket hat, face hidden, writing notes at a Kingston jerk stand" fill sizes="(max-width: 860px) 100vw, 520px" />
      </div>
      <div className="critic-copy">
        <h2 id="critic-heading">Meet the critic</h2>
        <p>I keep my face off the page so I can walk in, order and see how a place treats a regular customer.</p>
        <p>If a restaurant invites me back or picks up the bill, I’ll tell you before you read the verdict.</p>
        <div className="service-actions">
          <a className="btn btn-primary" href="https://www.tiktok.com/@whenwihungry" target="_blank" rel="noopener noreferrer">Follow on TikTok<span className="sr-only"> (opens in a new tab)</span></a>
          <Link className="btn btn-outline" href="/about">About the critic</Link>
        </div>
      </div>
    </div>
  </section>;
}
