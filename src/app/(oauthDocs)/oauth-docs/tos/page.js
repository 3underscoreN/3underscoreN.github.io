import { Link } from "next-view-transitions";

export default function tosPage() {
  return (
    <div className="flex flex-col text-wrap text-justify w-full h-full gap-4 px-8 pt-12 pb-16">
      <h1 className="text-4xl font-bold">
        Terms of Service for 3_n's Auth Service
      </h1>
      <sub className="text-xs">
        Last updated at: <code>13 Dec 2026</code>
      </sub>
      <p>
        Thank you for using 3_n's Auth Service ("the Service")! Your use of the
        Service would be subject to the following Terms of Service ("ToS")
        agreement. Please read these terms carefully before using the service.
        By accessing or using the service, you agree to be bound by these terms.
        If you do not agree to these terms, please do not use the service.
      </p>
      <h2 className="text-2xl font-bold">1. Definitions</h2>
      <p>
        In this ToS, the following terms shall have the meanings ascribed to
        them below:
      </p>
      <ul className="list-disc list-outside pl-8">
        <li>
          "we", "us", or "our" refers to (i) 3_n, the owner and operator of the
          Service; and/or (ii) any third parties operating the Service on behalf
          of 3_n ("Third Party Operators"), as applicable.
        </li>
        <li>
          "you", "your", or "yours" refers to the individual or entity accessing
          or using the Service.
        </li>
        <li>
          "Service" means 3_n's Auth Service, including the sign-in flow, any
          related APIs, and the pages hosted under this domain that form part of
          it.
        </li>
        <li>
          "Third Party Providers" means the external identity providers we
          support for sign-in, currently Google (provided by Google LLC) and
          Discord (provided by Discord Inc.).
        </li>
        <li>
          "Account" means the record we create for you the first time you sign
          in to the Service through a Third Party Provider.
        </li>
        <li>
          "User Data" means the information described in Section 6 that we
          receive or store in connection with your Account.
        </li>
      </ul>
      <h2 className="text-2xl font-bold">2. Acceptance of Terms</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          By accessing or using the Service, you acknowledge that you have read,
          understood, and agree to be bound by these ToS. If you do not agree to
          these terms, you must not use the Service. We reserve the right to
          change this ToS from time to time without further notice.
        </li>
        <li>
          Your use of the Service is also subject to our{" "}
          <Link className="link" href="/oauth-docs/privacy">
            Privacy Policy
          </Link>
          , which explains what we collect and how we handle it.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">3. Eligibility</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          You must be at least 13 years old, or older if the law where you live
          requires a higher age for consent to online services, to use the
          Service.
        </li>
        <li>
          If you use the Service on behalf of an organisation, you represent
          that you have authority to bind that organisation to these ToS.
        </li>
        <li>
          We may refuse, suspend, or terminate access for anyone who does not
          meet these requirements.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">4. The Service</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          The Service is an authentication and identity service. It lets you
          sign in with a Google or Discord account and provides the applications
          that rely on it with a stable identifier for your Account.
        </li>
        <li>
          Where you sign in with Discord, the Service may also check which
          Discord servers you are currently a member of, so that applications
          built on the Service can grant or deny access based on server
          membership.
        </li>
        <li>
          The Service is an independent project. It is not affiliated with,
          endorsed by, or sponsored by Google or Discord.
        </li>
        <li>
          We may add, change, or remove features at any time. We do not
          guarantee that any particular feature, provider, or integration will
          remain available.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">5. Accounts and Security</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          You need a Google or Discord account to sign in. We do not receive or
          store your password for either provider; authentication happens on
          their systems.
        </li>
        <li>
          You are responsible for keeping your Third Party Provider account
          secure and for all activity that occurs under your Account.
        </li>
        <li>
          You must not create Accounts by automated means, share an Account with
          others, or use an Account to impersonate someone else.
        </li>
        <li>
          If you believe your Account has been accessed without your permission,
          revoke the Service's access in your Google or Discord security
          settings and contact us using the details in Section 15.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">6. Information We Collect</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          When you sign in, the Third Party Provider gives us a limited set of
          information about you. Depending on the provider, this includes:
          <ul className="list-disc list-outside pl-8">
            <li>your email address;</li>
            <li>
              your provider account identifier, display name, and avatar URL;
            </li>
            <li>
              for Discord, the list of servers you are a member of, including
              their identifiers and names.
            </li>
          </ul>
        </li>
        <li>
          We request only the permissions needed to sign you in and, for
          Discord, to determine server membership. We do not read your messages,
          your direct messages, or the contents of any server.
        </li>
        <li>
          We use this information to create and maintain your Account,
          authenticate you, and decide what you are allowed to access. We do not
          sell your User Data, and we do not use it for advertising.
        </li>
        <li>
          The Service and its data are hosted and managed using Cloudflare,
          which provides our infrastructure, database, and security services.
          Cloudflare processes User Data on our behalf and does not use it for
          its own purposes.
        </li>
        <li>
          We keep User Data for as long as your Account exists. If you want your
          Account and its data deleted, contact us using the details in Section
          15 and we will remove it, except where we are required to keep records
          by law.
        </li>
        <li>
          You can disconnect the Service at any time from your Google or Discord
          account settings. Doing so stops future collection, but it does not
          automatically delete data we already hold.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">7. Acceptable Use</h2>
      <p>You agree not to:</p>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          use the Service for anything unlawful, or in breach of Google's or
          Discord's terms;
        </li>
        <li>
          attempt to access Accounts, systems, or data that are not yours,
          including by probing, scanning, or bypassing authentication or rate
          limits;
        </li>
        <li>
          interfere with the operation of the Service, including by flooding it
          with requests, scraping it at scale, or introducing malicious code;
        </li>
        <li>
          use the Service to harass, threaten, or harm another person, or to
          distribute spam or malware;
        </li>
        <li>
          misrepresent your identity or your affiliation with any person or
          organisation; or
        </li>
        <li>
          resell, sublicense, or provide the Service to third parties as your
          own product.
        </li>
      </ol>
      <p>
        We may suspend or terminate your access if we reasonably believe you
        have broken these rules.
      </p>
      <h2 className="text-2xl font-bold">8. Third Party Services</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          Signing in requires Google or Discord, and hosting relies on
          Cloudflare. Your use of those services is governed by their own terms
          and privacy policies, which we do not control.
        </li>
        <li>
          Google, Discord, and Cloudflare are not our agents, and we are not
          responsible for their acts, omissions, outages, or changes to their
          APIs or policies.
        </li>
        <li>
          If a provider changes or revokes the information it gives us, some
          parts of the Service may stop working for you.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">9. Intellectual Property</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          The Service, including its code, design, and content (but excluding
          your User Data and the Third Party Providers' marks), belongs to us
          and is protected by applicable intellectual property laws.
        </li>
        <li>
          We grant you a limited, non-exclusive, non-transferable, revocable
          licence to use the Service for its intended purpose, subject to these
          ToS.
        </li>
        <li>
          You may not copy, modify, distribute, or create derivative works from
          the Service except as permitted by law or with our written permission.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">
        10. Availability, Changes, and Termination
      </h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          The Service is provided free of charge, on an "as available" basis. We
          may take it offline for maintenance, or discontinue it entirely, at
          any time.
        </li>
        <li>
          You may stop using the Service at any time. We may suspend or
          terminate your access if you breach these ToS, if we are required to
          by law, or if continuing to provide the Service is no longer
          practical.
        </li>
        <li>
          Sections that by their nature should survive termination, including
          Sections 6, 9, 11, 12, 13, and 14, will continue to apply.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">11. Disclaimers</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          The Service is provided "as is" and "as available", without warranties
          of any kind, whether express, implied, or statutory, including any
          warranty of merchantability, fitness for a particular purpose, or
          non-infringement.
        </li>
        <li>
          We do not warrant that the Service will be uninterrupted, error-free,
          or secure, or that any data will not be lost. You use it at your own
          risk.
        </li>
        <li>
          Nothing in these ToS excludes or limits any warranty or right that
          cannot lawfully be excluded or limited in your jurisdiction.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">12. Limitation of Liability</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          To the fullest extent permitted by law, we are not liable for any
          indirect, incidental, special, consequential, or punitive damages, or
          for any loss of profits, data, goodwill, or business opportunity,
          arising out of or relating to your use of the Service.
        </li>
        <li>
          To the fullest extent permitted by law, our total liability for all
          claims relating to the Service is limited to the greater of the amount
          you paid us in the twelve months before the claim arose, or CAD $50.
        </li>
        <li>
          These limits apply regardless of the theory of liability and even if
          we have been advised of the possibility of such damages.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">13. Indemnity</h2>
      <p>
        You agree to indemnify and hold us harmless from any claims, losses,
        liabilities, and expenses (including reasonable legal fees) arising from
        your breach of these ToS, your misuse of the Service, or your violation
        of the rights of any third party.
      </p>
      <h2 className="text-2xl font-bold">14. Changes to These Terms</h2>
      <p>
        We may update these ToS from time to time. The date at the top of this
        page shows when it was last revised. Continuing to use the Service after
        a change means you accept the revised terms. If you do not agree to a
        change, you must stop using the Service.
      </p>
      <h2 className="text-2xl font-bold">15. Governing Law and Contact</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          These ToS are governed by the laws of <code>Hong Kong SAR</code>,
          without regard to its conflict of law rules. Any dispute will be
          subject to the exclusive jurisdiction of the courts there.
        </li>
        <li>
          Questions about these ToS or requests about your User Data can be sent
          to <code>me@3underscoreN.work</code>.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">16. General</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          If any provision of these ToS is found unenforceable, the rest will
          remain in effect.
        </li>
        <li>
          These ToS and our Privacy Policy are the entire agreement between you
          and us regarding the Service.
        </li>
        <li>
          Our failure to enforce a provision is not a waiver of our right to do
          so later.
        </li>
        <li>
          You may not assign your rights under these ToS without our consent. We
          may assign ours in connection with a transfer of the Service.
        </li>
      </ol>
    </div>
  );
}
