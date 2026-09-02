import { site } from "@/content/site";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/Hero";
import { Section, SectionHead, SectionTitle, Para } from "@/components/Section";

export const metadata = {
  title: `Privacy — ${site.name}`,
  description:
    "How Claude Email, a personal Google Workspace tool, handles data.",
};

const LAST_UPDATED = "September 2, 2026";

function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="mb-5 max-w-[640px] list-disc space-y-2.5 pl-5 text-[17px] leading-[1.75] text-ink-2">
      {items.map((item, i) => (
        <li key={i} style={{ textWrap: "pretty" }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <PageShell active="privacy">
      <Hero
        tag="/privacy"
        titleTop="Privacy"
        titleBottom="policy"
        blurb="This covers Claude Email, a personal tool that connects my own Google accounts to Claude. It is not a product, it has no users other than me, and it runs entirely on my own machine."
      />

      <Section>
        <SectionHead num="01" label="What this is" accent={LAST_UPDATED} />
        <SectionTitle>A single-user tool, not a service</SectionTitle>
        <Para>
          Claude Email is a local program I run on my own computer. It lets
          Claude read and draft email in Google accounts that I personally own
          and have explicitly authorized. It is not offered to the public, has
          no sign-up, and hosts nothing.
        </Para>
        <Para>
          There is no server. No data is transmitted to or stored on{" "}
          {site.domain} or any infrastructure I operate. This page exists
          because Google requires a published privacy policy before an OAuth
          app can leave testing mode.
        </Para>
      </Section>

      <Section>
        <SectionHead num="02" label="Data accessed" />
        <SectionTitle>What it can see</SectionTitle>
        <Para>
          With my authorization, the tool requests these Google permissions:
        </Para>
        <Bullets
          items={[
            <>
              <strong>Gmail</strong> — reading messages, labels, and settings,
              and creating drafts.
            </>,
            <>
              <strong>Google Calendar</strong> — read-only.
            </>,
            <>
              <strong>Google Drive</strong> — read-only.
            </>,
          ]}
        />
        <Para>
          It cannot send, reply to, or forward email. Those capabilities are
          removed at the tool layer, not merely left unused — the underlying
          server is configured so that no send, reply, or forward function is
          ever exposed to Claude.
        </Para>
      </Section>

      <Section>
        <SectionHead num="03" label="Handling" />
        <SectionTitle>Where the data goes</SectionTitle>
        <Para>
          Message bodies, calendar entries, and file contents are fetched on
          demand and held in memory only for the length of a request. They are
          never written to disk, indexed, or retained.
        </Para>
        <Para>
          The tool does keep a debug log on my machine. It records operational
          metadata — which account a request used, search queries, and the
          subject lines of drafts it creates — but not message bodies. That log
          is local, permission-restricted, and never leaves the machine.
        </Para>
        <Para>
          Content I ask about — an email I want summarized, a thread I want a
          reply drafted for — is sent to Anthropic&rsquo;s Claude models to
          produce that answer. That is the purpose of the tool, and it is
          governed by{" "}
          <a
            href="https://www.anthropic.com/legal/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sage-mid underline underline-offset-2 transition-colors hover:text-ink"
          >
            Anthropic&rsquo;s privacy policy
          </a>
          .
        </Para>
        <Para>
          OAuth tokens are stored in a permission-restricted directory on my
          own machine and are used solely to re-authenticate to Google. They
          are never transmitted anywhere else.
        </Para>
      </Section>

      <Section>
        <SectionHead num="04" label="Commitments" />
        <SectionTitle>What never happens</SectionTitle>
        <Bullets
          items={[
            "No data is sold, rented, or shared with third parties.",
            "No advertising, profiling, or tracking of any kind.",
            "No human other than me ever reviews the data.",
            "No use of the data for any purpose beyond answering my own requests.",
          ]}
        />
        <Para>
          Claude Email&rsquo;s use and transfer of information received from
          Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sage-mid underline underline-offset-2 transition-colors hover:text-ink"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </Para>
      </Section>

      <Section>
        <SectionHead num="05" label="Control" />
        <SectionTitle>Revoking access</SectionTitle>
        <Para>
          Access can be withdrawn at any time from{" "}
          <a
            href="https://myaccount.google.com/permissions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sage-mid underline underline-offset-2 transition-colors hover:text-ink"
          >
            Google Account permissions
          </a>
          . Revoking immediately invalidates the stored tokens, after which the
          tool can access nothing.
        </Para>
        <Para>
          Questions about this policy can go to{" "}
          <a
            href="mailto:benjamin.holderbein@gmail.com"
            className="text-sage-mid underline underline-offset-2 transition-colors hover:text-ink"
          >
            benjamin.holderbein@gmail.com
          </a>
          .
        </Para>
      </Section>
    </PageShell>
  );
}
