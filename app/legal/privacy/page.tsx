import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function Privacy() {
  return (
    <section
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "72px 24px 80px",
      }}
    >
      <div className="prose anim-fade-up">
        <p className="eyebrow">Privacy</p>

        <h1>Privacy Policy</h1>

        <p style={{ color: "var(--muted)", fontSize: 14 }}>
          Last updated: 4 December 2026
        </p>

        <p>
          Sail Scoring takes a minimal-data approach. We collect what we need
          to run the service, nothing more. This page explains what that is,
          why we have it, where it lives, and what you can do about it.
        </p>

        <h2>Who we are</h2>

        <p>
          Sail Scoring is operated by Mark McLoughlin, based in Ireland, who
          is the data controller for the purposes of this policy. The contact
          for all privacy matters is{" "}
          <a href="mailto:mark@hyc.ie" className="text-link">
            mark@hyc.ie
          </a>
          .
        </p>

        <h2>What we collect, and why</h2>

        <h3>Scorers (account holders)</h3>

        <p>
          When you sign up for an account we collect your{" "}
          <strong>email address, your name, and the club or class
          association you score for</strong>. Sign-in is by magic link sent to
          your email — we do not collect or store a password. We use this
          information to identify you within a workspace, to send you the
          magic links you request, and to send occasional service-related
          email (a security notice, a planned outage, a material change to
          this policy or the Terms). We do not use it for marketing.
        </p>

        <p>
          The lawful basis for processing scorer account data is performance
          of our agreement with you (the Terms of Service) and, for security
          and abuse prevention, our legitimate interest in keeping the service
          running and uncompromised.
        </p>

        <h3>Competitors and race data</h3>

        <p>
          Workspaces contain race data: competitor names, sail numbers, club
          affiliations, handicap ratings, finish times, results, and the
          published standings that follow. This is, in practice, the same
          information that clubs and class associations have long posted to
          the web, where it is already openly accessible. A workspace may also
          record other details about an entry in fields it names itself, such
          as a rig size or a sponsor; these are published only where the
          workspace makes them a column of its results.
        </p>

        <p>
          Published results pages are public, and open to search engines and
          to AI assistants that read the web, so they can be found the same way
          results posted on a club&apos;s own website can. Nothing unpublished
          is ever public.
        </p>

        <p>
          Where a workspace enables it, recurring competitors can be linked
          into a single persistent profile, so that a sailor&apos;s results
          across different series sit together rather than scattered across
          separate regattas. Published results may then be surfaced as a
          public per-competitor timeline and a searchable index of competitors
          by name and sail number. These views draw only on results the
          workspace has already published — nothing unpublished appears in
          them — and they are kept out of search engines: anyone with the link
          can open them, but they are not offered to search. The workspace owner decides whether to enable this and what to
          publish.
        </p>

        <p>
          For this data,{" "}
          <strong>
            the workspace owner (the club or class association) is the
            controller, and Sail Scoring is a processor
          </strong>
          . We store and process competitor data on the club&apos;s
          instructions. We do not sell it, share it with third parties for
          their own purposes, or use it to train anything. If a competitor
          wants their data corrected or removed, the right starting point is
          the club; if you are unable to reach the club, contact us and we
          will help.
        </p>

        <h3>World Sailing Sailor IDs</h3>

        <p>
          Events sailed under international notices of race require each
          competitor to hold a World Sailing Sailor ID &mdash; a public
          identifier tied to that sailor&apos;s World Sailing profile. Where a
          workspace enables it, a series can record the ID of the primary
          sailor on each entry: stored with the rest of that competitor&apos;s
          record, shown on published results as a link to their World Sailing
          biography, and included in the data export attached to a published
          page. A scorer can also use it for two things they start by hand
          &mdash; matching an organising authority&apos;s seeding list to the
          entry list, where we keep the resulting seeding position and not the
          ranking document, and checking the recorded IDs against World
          Sailing&apos;s datafeed, where we read the name and nationality
          returned and store neither.
        </p>

        <h3>Race officials</h3>

        <p>
          A workspace can also record the race management team &mdash; the
          names of the people who ran an event or an individual race, each with
          a World Sailing role such as Race Officer or Recorder. These are
          named individuals who are not competitors, so recording a team and
          publishing one are separate steps: nothing about the race management
          team appears on a published results page, or in the data export
          attached to it, unless the scorer turns on publishing for that series.
          It is off by default. As with competitor data, the workspace owner is
          the controller and decides what to publish; a person named as an
          official who wants that changed should start with the club, and we
          will help if the club cannot be reached.
        </p>

        <h3>Club FTP credentials</h3>

        <p>
          Some clubs publish results to their own website by FTP. If you
          configure FTP publishing for your workspace, we store the
          credentials you provide (hostname, username, password) so we can
          deliver the files you ask us to. These credentials are encrypted at
          rest and only used for the publishing task you configured. We will
          never publish anywhere you have not configured.
        </p>

        <h3>Activity log</h3>

        <p>
          Each workspace has an activity log recording who did what within
          that workspace — adding a competitor, recording a finish, publishing
          results, inviting a member. This is visible to members of the
          workspace and exists so that a panel of scorers can keep each other
          honest about who changed what. The lawful basis is our and the
          workspace&apos;s legitimate interest in an auditable record of
          changes.
        </p>

        <h3>Support access</h3>

        <p>
          When you ask us for help with a series, we may need to look at it.
          Where a file or a published link does not answer the question, the
          maintainer can join your workspace as a read-only member for a
          limited time &mdash; 24 hours unless a longer or shorter period is
          agreed &mdash; and only in response to your request. Both the join
          and the end of that access are written to your workspace&apos;s
          activity log with the reason, so every member of the workspace can
          see who was there, when, and why. Access ends automatically when the
          time is up. We do not hold standing access to any workspace: the
          workspace owner remains the controller of its data, and this is us
          acting on the owner&apos;s instruction as processor. If you would
          rather we did not join your workspace, say so when you ask for help
          and we will work from what you send us instead.
        </p>

        <h2>Cookies</h2>

        <p>
          We use cookies for one purpose: keeping you signed in. When you
          authenticate, we set a session cookie (and a CSRF token) so that
          subsequent requests know who you are. These are strictly necessary
          to provide the service you have asked for and do not require
          consent. We do not use analytics cookies, advertising cookies, or
          any third-party tracking. There is no consent banner because there
          is nothing to consent to.
        </p>

        <h2>Where your data lives</h2>

        <p>
          The application and its database run in the European region. In
          concrete terms:
        </p>

        <ul>
          <li>
            <strong>Application and file storage:</strong> Vercel, Dublin
            (DUB1) region.
          </li>
          <li>
            <strong>Database:</strong> Neon, London (LHR1) region. The United
            Kingdom benefits from an EU adequacy decision, so data hosted
            there does not require additional transfer safeguards.
          </li>
          <li>
            <strong>Transactional email:</strong> Resend, used to deliver
            sign-in magic links and the occasional service email.
          </li>
        </ul>

        <p>
          Our providers (Vercel, Neon, Resend) are US-incorporated companies
          operating EU/UK infrastructure. Where any incidental transfer to the
          United States occurs in the course of providing the service, we
          rely on the EU-US Data Privacy Framework and Standard Contractual
          Clauses as applicable.
        </p>

        <h3>Connected apps</h3>

        <p>
          A scorer can connect an app built by someone else &mdash; a
          course-plotting page, say, or a club&apos;s race-day app &mdash; so it
          can work in Sail Scoring on their behalf. Nothing is shared until
          they do: they sign in to Sail Scoring, choose one workspace, and are
          shown what the app is asking to do (read the workspace&apos;s series,
          including competitor details and results; set up races and their
          courses; publish results) before they allow it. An app can be
          connected only to a workspace whose owner has had connected apps
          switched on, and can never do more than the connecting scorer&apos;s
          own role in that workspace allows. Everything it changes is written
          to the workspace&apos;s activity log as that scorer&apos;s change,
          made through the app.
        </p>

        <p>
          The app receives the data it reads under its own terms, as a
          recipient chosen by the scorer and the club, not as our
          sub-processor; we do not send it anything the scorer did not allow.
          To connect an app we keep a record of the grant (who, which app,
          which workspace, what it may do) and the access tokens issued for
          it, stored hashed. A scorer can disconnect any app from their
          account page, which ends its access at once, and the workspace owner
          can ask us to switch connected apps off for the workspace, which cuts
          every app off from it.
        </p>

                <h2>Sub-processors</h2>

        <p>The complete list of sub-processors we rely on:</p>

        <ul>
          <li>
            <strong>Vercel Inc.</strong> — hosting, compute, file storage
            (Dublin region).
          </li>
          <li>
            <strong>Neon Inc.</strong> — managed Postgres database (London
            region).
          </li>
          <li>
            <strong>Resend</strong> — transactional email delivery.
          </li>
        </ul>

        <p>
          If we add, remove, or substantially change a sub-processor we will
          update this page.
        </p>

        <p>
          <strong>World Sailing is not a sub-processor</strong>: nothing is
          hosted with or processed by them on our behalf. We query their
          public register when a scorer runs the Sailor ID check above, and
          keep none of what comes back.
        </p>

        <h2>How long we keep it</h2>

        <ul>
          <li>
            <strong>Scorer accounts:</strong> for as long as the account is
            active. When you delete your account we remove your personal
            details immediately; routine database backups age out within 30
            days.
          </li>
          <li>
            <strong>Workspace and race data:</strong> for as long as the
            workspace exists. The workspace owner decides what to delete and
            when. If a workspace is deleted, its data is removed; backups age
            out within 30 days.
          </li>
          <li>
            <strong>Magic-link tokens:</strong> minutes — they expire
            automatically once used or after a short timeout.
          </li>
          <li>
            <strong>Session cookies:</strong> until you sign out or the
            session expires.
          </li>
          <li>
            <strong>Activity log:</strong> retained for the life of the
            workspace.
          </li>
          <li>
            <strong>Connected apps:</strong> an app&apos;s access tokens last
            an hour and its refresh tokens up to 90 days; the record of a grant
            lasts until the scorer disconnects the app or deletes their
            account, when it and its tokens are removed.
          </li>
        </ul>

        <h2>Your rights</h2>

        <p>
          Under the GDPR you have the right to access the personal data we
          hold about you, to have it corrected if it is wrong, to have it
          erased, to restrict or object to how we use it, and to receive a
          copy in a portable form. To exercise any of these, email{" "}
          <a href="mailto:mark@hyc.ie" className="text-link">
            mark@hyc.ie
          </a>
          . We will respond within one month.
        </p>

        <p>
          If you are unhappy with how we have handled your data, you can
          complain to the Irish Data Protection Commission at{" "}
          <a
            href="https://www.dataprotection.ie"
            className="text-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            dataprotection.ie
          </a>
          .
        </p>

        <h2>Changes to this policy</h2>

        <p>
          If we make material changes to this policy we will update the
          &ldquo;last updated&rdquo; date at the top and, for material changes
          that affect you directly, send notice by email to active account
          holders.
        </p>

        <h2>Contact</h2>

        <p>
          For privacy questions, requests, or anything else covered by this
          page:{" "}
          <a href="mailto:mark@hyc.ie" className="text-link">
            mark@hyc.ie
          </a>
          .
        </p>
      </div>
    </section>
  );
}
