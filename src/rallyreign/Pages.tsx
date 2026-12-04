import type { ReactNode } from 'react'
import { Email, Layout } from './Layout'
import { game } from './game'

const P = game.publisher

export function Overview() {
  return (
    <Layout
      page="home"
      title="Rallyreign"
      intro={<p>Rallyreign is a mobile strategy game for iOS and Android, made and published by {P} in Australia.</p>}
    >
      <ul className="rr-cards">
        <Card href="/rallyreign/support" icon="pi pi-question-circle" title="Support" text="Contact us and find answers to common questions." />
        <Card href="/rallyreign/privacy" icon="pi pi-shield" title="Privacy policy" text="What we collect, why, and the choices you have." />
        <Card href="/rallyreign/terms" icon="pi pi-file" title="Terms of service" text="The rules of the game, purchases and refunds." />
        <Card href="/rallyreign/delete-account" icon="pi pi-trash" title="Delete your account" text="Remove your account and data, in the game or by email." />
      </ul>
    </Layout>
  )
}

function Card({ href, icon, title, text }: { href: string; icon: string; title: string; text: string }) {
  return (
    <li>
      <a className="rr-card" href={href}>
        <i className={icon} aria-hidden />
        <strong>{title}</strong>
        <span>{text}</span>
      </a>
    </li>
  )
}

export function Support() {
  return (
    <Layout
      page="support"
      title="Support"
      intro={
        <p>
          Need a hand? Email <Email /> and a real person will get back to you, usually within two business days (Melbourne time). Please include your
          device, the game version and your player ID if you can.
        </p>
      }
    >
      <h2>Frequently asked questions</h2>
      <Faq q="Where do I find my player ID?">
        Open <b>Settings</b> in the game. Your player ID is shown under <b>Account</b>, and you can tap it to copy it. Including it in an email helps us
        find your account quickly.
      </Faq>
      <Faq q="I'm playing as a guest. How do I keep my progress?">
        A guest (anonymous) account saves to the cloud, but it is tied to the current install. If you delete the game or change devices, a guest
        account can't be recovered. To keep it safe, open <b>Settings → Account</b> and link an email address.
      </Faq>
      <Faq q="How do I move my progress to a new phone?">
        Link your account to an email address on the old device, then sign in with the same email on the new one. Your cloud save loads
        automatically. Progress moves between iOS and Android too.
      </Faq>
      <Faq q="I bought something and didn't get it.">
        First, restart the game while connected to the internet, because purchases are confirmed with Apple or Google before they are delivered. If
        it still hasn't arrived, use <b>Restore purchases</b> in Settings, then email us with your player ID and the order number from your receipt
        (it starts with <code>GPA.</code> on Google Play, or find it in your Apple purchase history).
      </Faq>
      <Faq q="How do I get a refund?">
        Payments are handled by Apple and Google, so refunds are too. On iPhone or iPad, go to{' '}
        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. On Android, see{' '}
        <a href="https://support.google.com/googleplay/answer/2479637">Google Play's refund page</a>. Nothing here limits your rights under the
        Australian Consumer Law or other consumer laws that apply to you.
      </Faq>
      <Faq q="Are there loot boxes?">
        No. Everything sold in Rallyreign shows exactly what you get before you pay. There are no paid random rewards.
      </Faq>
      <Faq q="How do I change my ad and tracking choices?">
        Rewarded ads are optional: you only see one when you choose to watch it for a reward. In the EU, UK and some other regions you can change
        your ad consent at any time from <b>Settings → Privacy</b>. On iPhone and iPad you can change tracking permission in the iOS Settings app
        under <b>Privacy &amp; Security → Tracking</b>.
      </Faq>
      <Faq q="Someone is being abusive in alliance chat.">
        Press and hold their message and choose <b>Report</b>, or email us with their player name and the time it happened. You can also block a
        player so you no longer see their messages. We review reports and act on breaches of our <a href="/rallyreign/terms">terms</a>.
      </Faq>
      <Faq q="How do I delete my account?">
        You can delete it in the game, or ask us by email. See <a href="/rallyreign/delete-account">Delete your account</a> for the steps and what
        gets deleted.
      </Faq>

      <h2>Contact</h2>
      <address>
        {P}
        <br />
        {game.address}
        <br />
        <Email />
      </address>
    </Layout>
  )
}

function Faq({ q, children }: { q: string; children: ReactNode }) {
  return (
    <details className="rr-faq">
      <summary>{q}</summary>
      <p>{children}</p>
    </details>
  )
}

export function Privacy() {
  return (
    <Layout
      page="privacy"
      title="Privacy policy"
      draft
      updated={game.updated}
      intro={
        <p>
          This policy explains how {P} (“we”, “us”) collects, uses, shares and protects personal information when you play Rallyreign on iOS or
          Android. We are the controller of your personal information. We collect what the game needs to work, we never sell your personal
          information, and we don't sell anything to children.
        </p>
      }
    >
      <h2>1. Who we are</h2>
      <p>
        {P}, {game.address}. Email <Email /> for any privacy question or request.
      </p>

      <h2>2. What we collect</h2>
      <h3>Your account</h3>
      <ul>
        <li>
          <b>Guest (anonymous) sign-in:</b> a random account ID created when you first play. It doesn't include your name or email.
        </li>
        <li>
          <b>Email sign-in:</b> your email address and an encrypted password or one-time login link, if you choose to link an email.
        </li>
        <li>Your player name, the answer you give to the age check, and your settings.</li>
      </ul>
      <h3>Your game</h3>
      <ul>
        <li>Your cloud save: progress, resources, items and achievements, so you can continue on another device.</li>
        <li>Alliance membership and the messages you send in alliance chat, which other members of your alliance can read.</li>
        <li>Reports you make about other players, and reports others make about you.</li>
      </ul>
      <h3>Purchases</h3>
      <p>
        When you buy something, Apple or Google processes the payment. We never receive your card or bank details. We receive and keep a record of
        the purchase (the item, price, currency, date, order or transaction ID and store receipt) and verify it with Apple or Google before
        delivering the item.
      </p>
      <h3>Analytics and diagnostics</h3>
      <p>
        We collect information about how the game is used and how it performs: gameplay events (such as levels reached and features used), session
        length, crashes and errors, device model, operating system, game version, language and approximate country (from your IP address). We use
        it to fix problems, balance the game and decide what to build next. It is linked to your account ID, not to your name.
      </p>
      <h3>Advertising</h3>
      <p>
        Rallyreign offers optional rewarded ads through Google AdMob: you choose to watch an ad in return for an in-game reward. To show and measure
        ads, Google may collect your device's advertising identifier (on iOS, only if you allow tracking), IP address, device information and
        interactions with ads. See <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from apps that use
        its services</a>.
      </p>

      <h2>3. Your choices about ads and tracking</h2>
      <ul>
        <li>
          <b>EU, UK and Switzerland:</b> before any ad is shown we ask for your consent using Google's consent tool (a certified consent management
          platform). If you don't consent, you may still see non-personalised or limited ads. You can change your choice at any time in{' '}
          <b>Settings → Privacy</b>.
        </li>
        <li>
          <b>iPhone and iPad:</b> we ask for permission through Apple's App Tracking Transparency prompt before your advertising identifier is used
          for tracking. If you say no, ads are not personalised using that identifier. You can change this in iOS Settings → Privacy &amp; Security
          → Tracking.
        </li>
        <li>
          <b>Android:</b> you can reset or delete your advertising ID in your device's settings (Settings → Privacy → Ads, or Google → Ads).
        </li>
        <li>Rewarded ads are always optional. You never have to watch one to play.</li>
      </ul>

      <h2>4. How we use your information</h2>
      <ul>
        <li>To run the game: create and secure your account, save your progress and run alliances and chat.</li>
        <li>To deliver purchases, verify them with Apple or Google, and keep records we must keep by law.</li>
        <li>To show optional rewarded ads and give you the reward.</li>
        <li>To keep the game fair and safe: prevent cheating and fraud, moderate chat and act on reports.</li>
        <li>To understand and improve the game, using analytics and crash reports.</li>
        <li>To answer you when you contact support.</li>
      </ul>
      <p>
        If you are in the EU, UK or a similar jurisdiction, our legal bases are: performing our contract with you (running the game and your
        purchases); our legitimate interests (security, fairness, moderation, analytics and improving the game); your consent (personalised ads
        and, where required, tracking); and complying with the law (tax and accounting records).
      </p>

      <h2>5. Children and the age check</h2>
      <p>
        Rallyreign asks your age before you play. If you tell us you are under 13 (or under the age of digital consent where you live), we treat
        you as a child: we only show non-personalised ads, we don't ask to track you, we don't use your information for marketing, and in-app
        purchases are not offered to you. We don't knowingly collect more personal information from a child than the game needs to run. If you
        think a child has given us personal information they shouldn't have, email <Email /> and we will delete it.
      </p>

      <h2>6. Who we share it with</h2>
      <p>We share personal information only with service providers who help us run the game, and only for that purpose:</p>
      <ul>
        <li>
          <b>Supabase</b> hosts our accounts, database and cloud saves on servers in Seoul, South Korea.
        </li>
        <li>
          <b>Apple</b> and <b>Google</b> process payments and verify purchases.
        </li>
        <li>
          <b>Google (AdMob)</b> serves rewarded ads and manages ad consent.
        </li>
        <li>Our analytics and crash reporting providers, who process usage and diagnostic data for us.</li>
      </ul>
      <p>
        Other players see your player name, alliance and the messages you send in alliance chat. We may also disclose information if the law
        requires it, to protect players or the public, or as part of a sale or restructure of our business (in which case this policy continues to
        apply). We do not sell your personal information and we do not share it for cross-context behavioural advertising except through the ad
        choices described above.
      </p>

      <h2>7. Where your information is stored</h2>
      <p>
        We are based in Australia. Your game data is stored in South Korea, and our providers (including Apple and Google) may process it in the
        United States and other countries. Where the law requires it, we rely on safeguards such as the providers' standard contractual clauses
        and take reasonable steps to make sure they protect your information to a standard comparable to the Australian Privacy Principles.
      </p>

      <h2>8. How long we keep it</h2>
      <ul>
        <li>Your account, cloud save and chat messages: while your account exists. We delete them when you delete your account.</li>
        <li>Guest accounts that haven't been used for 24 months may be deleted.</li>
        <li>Purchase records: 7 years, as Australian tax law requires, even after you delete your account.</li>
        <li>Analytics and crash data: up to 26 months, then deleted or made anonymous.</li>
        <li>Support emails: up to 2 years after we resolve your request.</li>
      </ul>

      <h2>9. Security</h2>
      <p>
        Data is encrypted in transit and at rest, access is limited to the people who need it, and passwords are stored only as secure hashes. No
        system is perfectly secure, so if we become aware of a data breach that is likely to cause serious harm, we will tell you and the
        regulator as the law requires.
      </p>

      <h2>10. Your rights</h2>
      <p>
        Depending on where you live, you can ask to access, correct, delete or receive a copy of your personal information, object to or restrict
        how we use it, and withdraw your consent at any time. You can delete your account and data yourself in the game; see{' '}
        <a href="/rallyreign/delete-account">Delete your account</a>. For anything else, email <Email />. We will reply within 30 days and may
        need to confirm it's your account first.
      </p>
      <p>
        If you're not happy with how we handle your complaint, you can contact the Office of the Australian Information Commissioner (
        <a href="https://www.oaic.gov.au">oaic.gov.au</a>), or your local data protection authority if you are in the EU or UK.
      </p>

      <h2>11. Changes to this policy</h2>
      <p>
        We will post any changes on this page and update the date at the top. If a change is significant, we will also tell you in the game before
        it takes effect.
      </p>
    </Layout>
  )
}

export function Terms() {
  return (
    <Layout
      page="terms"
      title="Terms of service"
      draft
      updated={game.updated}
      intro={
        <p>
          These terms are an agreement between you and {P} (“we”, “us”) for playing Rallyreign. By downloading or playing the game you agree to them.
          If you don't agree, please don't play.
        </p>
      }
    >
      <h2>1. Who can play</h2>
      <p>
        You must be old enough to agree to these terms where you live, or have a parent or guardian agree to them for you. If you are under 18, a
        parent or guardian should review these terms with you and is responsible for your use of the game, including any purchases.
      </p>

      <h2>2. Your account</h2>
      <p>
        You can play with a guest account or link an email address. Keep your login details secure and don't share, sell or transfer your account.
        A guest account is tied to your device and can't be recovered if the game is deleted, so we recommend linking an email. You are responsible
        for what happens on your account.
      </p>

      <h2>3. Your licence to play</h2>
      <p>
        We give you a personal, non-exclusive, non-transferable, revocable licence to download and play Rallyreign for your own non-commercial
        entertainment on devices you own or control. We (and our licensors) own the game, its content and its virtual items. You may not copy,
        modify, reverse engineer or resell the game, except as the law allows.
      </p>

      <h2>4. Virtual currency and items</h2>
      <ul>
        <li>
          Rallyreign may let you buy virtual currency and items with real money through the App Store or Google Play. You can play the whole game
          without paying.
        </li>
        <li>
          <b>Known contents:</b> every purchase shows exactly what you will receive, and its price in your local currency, before you pay. There are
          no loot boxes or other paid random rewards.
        </li>
        <li>
          Virtual currency and items are licensed to you, not sold. They have no real-world value, can't be exchanged for money or anything outside
          the game, and can't be transferred or traded between accounts.
        </li>
        <li>
          Purchases are delivered to your account after Apple or Google confirms them. If an item doesn't arrive, contact us (see{' '}
          <a href="/rallyreign/support">Support</a>) and we will fix it.
        </li>
        <li>We may change in-game prices and items in future, but not ones you have already bought.</li>
      </ul>

      <h2>5. Payments and refunds</h2>
      <p>
        All payments are made through Apple or Google and are subject to their terms. Because they process the payment, refund requests go to
        them: on iOS through <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, and on Android through{' '}
        <a href="https://support.google.com/googleplay/answer/2479637">Google Play</a>. If a refund is granted, we may remove the purchased items
        (or an equivalent amount of currency) from your account. Nothing in these terms excludes, restricts or modifies any right or remedy you have
        under the Australian Consumer Law or other consumer protection laws that can't lawfully be excluded, including a right to a refund for a
        major failure.
      </p>

      <h2>6. Rewarded ads</h2>
      <p>
        Some rewards are available by choosing to watch an ad. Watching ads is optional. We can't guarantee an ad will always be available, and we
        may change or stop ad rewards.
      </p>

      <h2>7. Alliance chat and how to behave</h2>
      <p>When you play, including in alliance chat, you agree not to:</p>
      <ul>
        <li>harass, threaten, bully or abuse anyone, or post hateful, sexual, violent or illegal content;</li>
        <li>share anyone's personal information, including your own contact details with players you don't know;</li>
        <li>cheat, exploit bugs, use bots, hacks or modified clients, or interfere with the game or its servers;</li>
        <li>buy, sell or trade accounts, currency or items outside the game, or advertise or spam;</li>
        <li>impersonate anyone, including our staff.</li>
      </ul>
      <p>
        We may review chat and reports, remove content, and mute, suspend or ban accounts that break these rules. Please report anything that
        worries you in the game or by email. If a ban is for a serious or repeated breach, you may lose access to your account and its items.
      </p>

      <h2>8. Changes to the game</h2>
      <p>
        We keep developing Rallyreign, so features, content and balance will change. We may need to stop offering the game at some point; if we do,
        we will give you at least 60 days' notice in the game and stop selling virtual items when we announce it.
      </p>

      <h2>9. Ending these terms</h2>
      <p>
        You can stop playing and delete your account at any time (see <a href="/rallyreign/delete-account">Delete your account</a>). We may suspend
        or end your access if you seriously or repeatedly break these terms, or if the law requires it. Deleting your account removes your progress
        and items permanently.
      </p>

      <h2>10. Our responsibility to you</h2>
      <p>
        We provide the game “as is” and can't promise it will always be available or free of errors. To the extent the law allows, we are not
        liable for indirect or consequential loss, and our total liability to you is limited to the amount you paid us in the 12 months before the
        claim. If the Australian Consumer Law applies and our liability can be limited, it is limited to supplying the service again or paying the
        cost of having it supplied again. None of this limits liability that can't be limited by law.
      </p>

      <h2>11. Apple App Store</h2>
      <p>
        If you downloaded Rallyreign from the App Store: these terms are between you and us, not Apple, and we (not Apple) are responsible for the
        game, its support and any claims about it. Apple has no obligation to provide maintenance or support. If the game fails to meet any
        applicable warranty, you may notify Apple, and Apple may refund the purchase price of the app (if any); Apple has no other warranty
        obligation to the extent the law allows. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them
        against you. You confirm you are not in a country subject to a US Government embargo and are not on a US Government list of prohibited or
        restricted parties.
      </p>

      <h2>12. Privacy</h2>
      <p>
        Our <a href="/rallyreign/privacy">privacy policy</a> explains how we handle your personal information.
      </p>

      <h2>13. Changes to these terms</h2>
      <p>
        We may update these terms. We will post the new version here and update the date at the top, and tell you in the game before a significant
        change takes effect. If you keep playing after that, the new terms apply.
      </p>

      <h2>14. Governing law and contact</h2>
      <p>
        These terms are governed by the law of Victoria, Australia, and you and we submit to the courts there, without taking away any right you
        have to bring a claim in the courts where you live. Questions? Email <Email /> or write to {P}, {game.address}.
      </p>
    </Layout>
  )
}

export function DeleteAccount() {
  return (
    <Layout
      page="delete-account"
      title="Delete your account"
      intro={
        <p>
          You can delete your Rallyreign account and its data at any time, from inside the game or by emailing us. Rallyreign is published by {P}.
          Deleting your account is permanent: your progress, purchases and alliance membership can't be restored afterwards.
        </p>
      }
    >
      <h2>Option 1: in the game</h2>
      <ol>
        <li>Open Rallyreign and tap <b>Settings</b>.</li>
        <li>
          Go to <b>Account</b> and tap <b>Delete account</b>.
        </li>
        <li>Confirm. Your account is closed straight away and you are signed out.</li>
      </ol>
      <p>This works for both guest accounts and accounts linked to an email.</p>

      <h2>Option 2: by email</h2>
      <p>
        If you no longer have the game installed, email <Email /> with the subject <b>Delete my Rallyreign account</b>. Send it from the email
        address linked to your account, or include your player ID if you played as a guest. We may ask you to confirm the request before we delete
        anything, and we will reply to confirm once it's done.
      </p>

      <h2>What gets deleted</h2>
      <ul>
        <li>Your account, sign-in details, email address and player name</li>
        <li>Your cloud save: progress, resources, items and achievements</li>
        <li>Your alliance membership and the alliance chat messages you sent</li>
        <li>Analytics and diagnostic data linked to your account ID</li>
        <li>Your settings, age check answer and consent choices</li>
      </ul>

      <h2>What we keep, and for how long</h2>
      <ul>
        <li>
          <b>Purchase records</b> (item, price, date and order ID) for 7 years, because Australian tax law requires it. They are no longer linked to
          a playable account.
        </li>
        <li>
          <b>Records of serious breaches of our terms</b>, such as cheating or abuse, for up to 12 months, to stop banned players returning.
        </li>
        <li>
          <b>Backups</b>, which are overwritten within 30 days.
        </li>
        <li>Statistics that have been made anonymous and can't identify you.</li>
      </ul>

      <h2>How long it takes</h2>
      <p>
        We delete your data within 30 days of your request, and it is gone from backups within a further 30 days. Deleting the game from your device
        does <b>not</b> delete your account, and doesn't cancel any subscriptions you have with Apple or Google.
      </p>
      <p>
        To ask for some of your data to be deleted without closing your account, email <Email />. See our <a href="/rallyreign/privacy">privacy
        policy</a> for more.
      </p>
    </Layout>
  )
}
