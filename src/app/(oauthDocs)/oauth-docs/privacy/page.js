import { Link } from "next-view-transitions";

export default function privacyPage() {
  return (
    <div className="flex flex-col text-wrap text-justify w-full h-full gap-4 px-8 pt-12 pb-16">
      <h1 className="text-4xl font-bold">
        Privacy Policy for 3_n's Auth Service
      </h1>
      <sub className="text-xs">
        Last updated at: <code>13 Dec 2026</code>
      </sub>
      <p>
        This Privacy Policy explains what information 3_n's Auth Service ("the
        Service") collects, why we collect it, and what we do with it. It
        applies to the sign-in flow, the pages under this domain, and any APIs
        that rely on the Service for authentication.
      </p>
      <p>
        It should be read together with our{" "}
        <Link className="link" href="/oauth-docs/tos">
          Terms of Service
        </Link>
        .
      </p>
      <h2 className="text-2xl font-bold">1. Who We Are</h2>
      <p>
        The Service is operated by 3_n, an independent personal project. For the
        purposes of applicable data protection law, 3_n is the controller of the
        information described below. You can reach us at{" "}
        <code>me@3underscoreN.work</code>.
      </p>
      <h2 className="text-2xl font-bold">2. Information We Collect</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          <span className="font-bold">Information from sign-in providers.</span>{" "}
          When you sign in with Google or Discord, the provider sends us a
          limited set of information about you:
          <ul className="list-disc list-outside pl-8">
            <li>your email address and whether it is verified;</li>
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
          <span className="font-bold">Account and session data.</span> We create
          a record linking your provider identity to your Account, and we issue
          session tokens or cookies so you stay signed in. These records include
          the identifier of the provider you used and timestamps for when your
          Account was created and last used.
        </li>
        <li>
          <span className="font-bold">Technical data.</span> Like most web
          services, our infrastructure processes basic request data such as your
          IP address, browser and device type, and the pages or endpoints you
          request. This data is used for security, abuse prevention, and
          troubleshooting.
        </li>
        <li>
          <span className="font-bold">Communications.</span> If you contact us,
          we keep the message and your reply address so we can respond.
        </li>
      </ol>
      <p>
        We do not collect your Google or Discord password, and we do not read
        your messages, direct messages, or the contents of any Discord server.
      </p>
      <h2 className="text-2xl font-bold">3. How We Use Information</h2>
      <ul className="list-disc list-outside pl-8">
        <li>to create and maintain your Account;</li>
        <li>to sign you in and keep you signed in;</li>
        <li>
          to determine what you are allowed to access, including checking
          Discord server membership where an application requires it;
        </li>
        <li>to detect and prevent abuse, fraud, and unauthorised access;</li>
        <li>to diagnose and fix problems with the Service;</li>
        <li>to respond to your questions and requests; and</li>
        <li>to comply with legal obligations.</li>
      </ul>
      <p>
        We do not sell your information, and we do not use it for advertising or
        profiling.
      </p>
      <h2 className="text-2xl font-bold">4. Legal Bases</h2>
      <p>
        If you are in the European Economic Area, the United Kingdom, or another
        jurisdiction that requires a legal basis, we rely on:
      </p>
      <ul className="list-disc list-outside pl-8">
        <li>
          <span className="font-bold">Performance of a contract</span> — to
          provide the Service you asked for, which requires an Account;
        </li>
        <li>
          <span className="font-bold">Legitimate interests</span> — to keep the
          Service secure, prevent abuse, and fix problems;
        </li>
        <li>
          <span className="font-bold">Legal obligation</span> — where we must
          keep or disclose information by law; and
        </li>
        <li>
          <span className="font-bold">Consent</span> — where we ask for it
          separately. You may withdraw consent at any time.
        </li>
      </ul>
      <h2 className="text-2xl font-bold">5. Cookies and Local Storage</h2>
      <p>
        The Service uses cookies or equivalent browser storage that are
        necessary for signing you in and keeping your session secure. We do not
        use advertising or third-party tracking cookies. Blocking these cookies
        will prevent you from signing in.
      </p>
      <h2 className="text-2xl font-bold">6. Sharing and Processors</h2>
      <ol className="list-[lower-alpha] list-outside pl-8">
        <li>
          <span className="font-bold">Cloudflare.</span> The Service and its
          data are hosted and managed using Cloudflare, which provides our
          infrastructure, database, and security services. Cloudflare processes
          information on our behalf as a processor and does not use it for its
          own purposes.
        </li>
        <li>
          <span className="font-bold">Google and Discord.</span> Sign-in happens
          on their systems, and they process your information under their own
          privacy policies. We only receive what you authorise them to share.
        </li>
        <li>
          <span className="font-bold">Applications using the Service.</span> If
          an application relies on the Service to authenticate you, it may
          receive your identifier and, where relevant, whether you are a member
          of a particular Discord server. It does not receive your email address
          unless we tell you otherwise at the time.
        </li>
        <li>
          <span className="font-bold">Legal and safety.</span> We may disclose
          information if required by law, legal process, or a valid request from
          a public authority, or where necessary to protect the rights, safety,
          or security of any person.
        </li>
        <li>
          <span className="font-bold">Business changes.</span> If the Service is
          transferred to someone else, information may be transferred with it,
          subject to this policy.
        </li>
      </ol>
      <h2 className="text-2xl font-bold">7. Retention</h2>
      <p>
        We keep Account information for as long as your Account exists. If you
        ask us to delete your Account, we remove the associated information
        within a reasonable period, except for records we must keep by law or
        that we need to resolve a dispute. Infrastructure logs held by
        Cloudflare are kept for the short period set by our configuration and
        its default retention.
      </p>
      <h2 className="text-2xl font-bold">8. Security</h2>
      <p>
        We use reasonable technical and organisational measures to protect
        information, including relying on Cloudflare for transport encryption,
        access controls, and abuse mitigation. No service can guarantee absolute
        security, so we cannot promise that unauthorised access will never
        happen.
      </p>
      <h2 className="text-2xl font-bold">9. Your Rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct,
        delete, restrict, or object to our processing of your information, to
        receive a portable copy, and to withdraw consent where processing is
        based on it. To exercise any of these, contact us at{" "}
        <code>me@3underscoreN.work</code> and we will respond within the time
        required by law. We may need to verify that the request relates to your
        Account.
      </p>
      <p>
        You can also disconnect the Service from your Google or Discord account
        settings at any time. That stops future collection but does not
        automatically delete information we already hold.
      </p>
      <p>
        If you are in the EEA or UK, you have the right to complain to your
        local data protection authority. We would appreciate the chance to
        address your concern first.
      </p>
      <h2 className="text-2xl font-bold">10. Children</h2>
      <p>
        The Service is not intended for anyone under 13, or under the minimum
        age for online consent where they live. If we learn that we have
        collected information from someone below that age, we will delete it.
      </p>
      <h2 className="text-2xl font-bold">11. International Transfers</h2>
      <p>
        Our infrastructure provider operates globally, so information may be
        processed in countries other than yours. Where required, transfers are
        covered by appropriate safeguards under the provider's terms.
      </p>
      <h2 className="text-2xl font-bold">12. Changes to This Policy</h2>
      <p>
        We may update this policy from time to time. The date at the top of this
        page shows when it was last revised. If a change is significant, we will
        try to make that clear on this page. Continuing to use the Service after
        a change means you accept the updated policy.
      </p>
      <h2 className="text-2xl font-bold">13. Contact</h2>
      <p>
        Questions, requests, or complaints about privacy can be sent to{" "}
        <code>me@3underscoreN.work</code>. See also our{" "}
        <Link className="link" href="/oauth-docs/tos">
          Terms of Service
        </Link>
        .
      </p>
    </div>
  );
}
