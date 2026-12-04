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
          Need a hand? Email <Email /> and a real person will get back to you. Please include your Player ID (in the game, tap <b>More</b>; tap
          the ID to copy it), your device and what happened.
        </p>
      }
    >
      <h2>Frequently asked questions</h2>
      <Faq q="Where do I find my Player ID?">
        Tap <b>More</b> in the game. Your Player ID is shown there, and you can tap it to copy it. Including it in an email helps us find your
        account quickly.
      </Faq>
      <Faq q="Do I need an account to play?">
        No. The game creates an account for you automatically the first time you open it, and saves your progress to the cloud. We don't ask for
        your name or email to play.
      </Faq>
      <Faq q="I bought something and didn't get it.">
        Purchases are checked with Apple or Google before they are delivered, so make sure you are online and restart the game. If it still
        hasn't arrived, email us with your Player ID and the order number from your App Store or Google Play receipt, and we'll fix it.
      </Faq>
      <Faq q="How do I get a refund?">
        Payments go through Apple or Google, so refunds are handled under their policies: on iPhone or iPad at{' '}
        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>, and on Android at{' '}
        <a href="https://play.google.com/store/account">play.google.com/store/account</a>. If a refund is given, the refunded items or Crystals are
        removed from your account. Nothing here limits your rights under the Australian Consumer Law or other consumer laws that apply to you.
      </Faq>
      <Faq q="Are there loot boxes?">
        No. Nothing you buy with money or Crystals gives a random reward. Every item shows exactly what you get, with its real-money price, before
        you buy. Heroes have a fixed price in shards and are never a random pull.
      </Faq>
      <Faq q="How do I control spending?">
        Set a monthly spending limit in the game. Lowering it works at once; raising or removing it takes effect after 24 hours. Your purchase
        history is in the game too. Players under 13 can't buy anything, and players aged 13 to 15 need a parent's approval.
      </Faq>
      <Faq q="How do I change my ad choices?">
        Reward ads are optional: you only see one when you choose to watch it for a reward. You can opt out of personalised ads in the game's
        settings, and in your phone's settings (iOS: Privacy &amp; Security › Tracking; Android: Ads › Delete advertising ID).
      </Faq>
      <Faq q="Someone is being abusive in alliance chat.">
        Report the message, and block the player to hide their messages for you. Messages reported by three different players are hidden
        automatically, and alliance officers can hide messages and mute members. You can also email us with the player's name and the time.
      </Faq>
      <Faq q="How do I delete my account?">
        In the game, tap <b>More</b>, then <b>Delete account</b>, then <b>Delete forever</b>. Or ask us by email. See{' '}
        <a href="/rallyreign/delete-account">Delete your account</a> for what is deleted and what we keep.
      </Faq>

      <h2>Contact</h2>
      <address>
        {P} (ABN {game.abn})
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
      updated={game.updated}
      intro={
        <p>
          Rallyreign (the “Game”) is published by {P} (ABN {game.abn}), an Australian company (“we”, “us”). This policy explains what we collect
          when you play, why, who we share it with and the choices you have. It applies worldwide.
        </p>
      }
    >
      <p>
        <b>Contact:</b> <Email />
        <br />
        <b>Postal address:</b> {game.address}
      </p>

      <h2>1. What we collect</h2>
      <ul>
        <li>
          <b>Player ID:</b> a random account number created when you first open the Game. We do not ask for your name or email to play. We use
          it to run your account and keep your progress.
        </li>
        <li>
          <b>Email address</b>, only if you choose to link one, so you can recover your account on another device.
        </li>
        <li>
          <b>Game progress:</b> buildings, levels, heroes, items and settings, saved to the cloud so your progress survives a new phone.
        </li>
        <li>
          <b>Birth month and year, and store country:</b> asked the first time you try to buy something or use free-text chat, to apply age
          rules: no purchases and quick chat only under 13, parent approval for purchases under 16, and stricter defaults for under-18s in the
          EU/EEA.
        </li>
        <li>
          <b>Alliance activity:</b> your player name, alliance membership, the messages you send in alliance chat (which other members can read),
          help requests, and reports and blocks you make or receive. We use it to run alliances and keep chat safe.
        </li>
        <li>
          <b>Purchase records:</b> product, price, currency, store transaction ID, date and refunds, to deliver what you paid for, check receipts
          with Apple or Google, enforce your spending limit, show your purchase history, handle refunds and meet tax law.
        </li>
        <li>
          <b>Spending limit</b> you set, to block purchases above it.
        </li>
        <li>
          <b>Basic technical data:</b> device type, operating system, app version and IP address (in server logs), for security, fraud
          prevention and fixing problems.
        </li>
      </ul>
      <p>
        We do not collect your precise location, contacts, photos, microphone or camera. Payments are handled by Apple or Google.{' '}
        <b>We never see your card or bank details.</b>
      </p>
      <p>
        <b>Ads.</b> The Game shows optional reward ads through Google AdMob that you choose to watch. Google may collect your device's advertising
        ID, IP address and ad interactions to show and measure ads (see{' '}
        <a href="https://policies.google.com/technologies/partner-sites">how Google uses this information</a>). We only allow personalised ads if
        you are 13 or older (16 or older in the EU/EEA, UK and other places that require it) and, where the law requires, after you agree: in the
        EU/EEA and UK we ask through Google's consent message, and on iPhone and iPad through Apple's App Tracking Transparency prompt. You can opt
        out of personalised ads in the Game's settings and in your phone settings (iOS: Tracking; Android: Ads › Delete advertising ID).
      </p>
      <p>
        <b>Analytics.</b> We measure how the Game is played (for example, which levels are hard and how long sessions last) to improve it.
        Analytics data is stored with our backend host, tied to your Player ID, not your name.
      </p>

      <h2>2. Why we're allowed to use it (EU/EEA and UK)</h2>
      <ul>
        <li>
          <b>Contract:</b> running your account, saving progress, alliances and chat, delivering purchases.
        </li>
        <li>
          <b>Legal obligation:</b> age checks for purchases, tax and consumer-law records.
        </li>
        <li>
          <b>Legitimate interests:</b> security, fraud prevention, chat moderation, fixing bugs, improving the Game.
        </li>
        <li>
          <b>Consent:</b> personalised ads, and analytics where consent is required. You can withdraw it any time in settings.
        </li>
      </ul>

      <h2>3. Who we share it with</h2>
      <p>
        We do not sell your personal information, and we don't share it for cross-context behavioural advertising except through the ad network
        described above, and only with your consent where required.
      </p>
      <ul>
        <li>
          <b>Supabase, Inc.</b> (our backend host) stores accounts, saves, age answers, alliance data, analytics and purchase records on servers in
          Seoul, South Korea (AWS ap-northeast-2).
        </li>
        <li>
          <b>Apple</b> and <b>Google</b> process payments and confirm receipts. Their own policies apply.
        </li>
        <li>
          <b>Google (AdMob)</b> serves reward ads and asks for ad consent. See section 1.
        </li>
        <li>
          <b>Other players</b> see your player name, alliance and the messages you send in alliance chat.
        </li>
        <li>
          <b>Authorities</b>, only when the law requires it.
        </li>
      </ul>
      <p>
        <b>Overseas transfers.</b> Your data is stored in South Korea and our service providers may process it in other countries, including the
        United States. For people in the EU/EEA and UK we rely on the European Commission's adequacy decision for South Korea and on Standard
        Contractual Clauses with providers elsewhere. For Australians, we take reasonable steps so overseas recipients handle your information
        consistently with the Australian Privacy Principles.
      </p>

      <h2>4. Children</h2>
      <p>
        The Game is not directed at children under 13. We do not knowingly collect more than the Player ID and game progress from a child under
        13. If a player tells us they are under 13 when asked for their age, <b>purchases and personalised ads are switched off</b> and alliance
        chat is limited to fixed quick-chat phrases. Players aged 13 to 15 need a parent's approval to buy, and under-18s in the EU/EEA have
        purchases off by default. If you're a parent and think your child has given us personal information, contact us and we will delete it.
      </p>

      <h2>5. How long we keep it</h2>
      <ul>
        <li>Game progress, alliance data, age answer and spending limit: until you delete your account, or after 24 months without signing in.</li>
        <li>
          Purchase records: 7 years after the purchase, because tax and consumer law require it. After account deletion we keep only what those
          laws need, separated from the deleted account.
        </li>
        <li>Server logs: up to 90 days.</li>
      </ul>

      <h2>6. Your choices and rights</h2>
      <p>Wherever you live, you can:</p>
      <ul>
        <li>
          <b>See</b> the data we hold about you, and get a copy.
        </li>
        <li>
          <b>Correct</b> it (for example a wrong age answer: contact support).
        </li>
        <li>
          <b>Delete</b> your account and its data: in the Game at <b>More › Delete account</b>, or by emailing us with your Player ID (shown under
          More). See <a href="/rallyreign/delete-account">Delete your account</a>.
        </li>
        <li>
          <b>Opt out</b> of personalised ads and, where consent is used, analytics.
        </li>
      </ul>
      <p>
        People in the EU/EEA and UK can also object to or restrict processing, and complain to their local data protection authority. Australians
        can complain to the Office of the Australian Information Commissioner (<a href="https://www.oaic.gov.au">oaic.gov.au</a>) if we don't
        resolve a complaint. California residents have the rights above under the CCPA/CPRA; we do not sell personal information as those laws
        define it.
      </p>
      <p>We reply within 30 days. We may ask for your Player ID to confirm the account is yours.</p>

      <h2>7. Security</h2>
      <p>
        Data is encrypted in transit (HTTPS). Each player can only read their own records, enforced on the server. Purchases are checked on the
        server, never trusted from the device. No system is perfectly secure; if a breach is likely to cause serious harm, we will tell affected
        players and regulators as the law requires.
      </p>

      <h2>8. Changes</h2>
      <p>If we change this policy in a way that matters, we will update the date above and tell you in the Game.</p>

      <h2>9. Contact</h2>
      <address>
        {P} (ABN {game.abn})
        <br />
        {game.address}
        <br />
        <Email />
      </address>
    </Layout>
  )
}

export function Terms() {
  return (
    <Layout
      page="terms"
      title="Terms of service"
      updated={game.updated}
      intro={
        <p>
          These terms are an agreement between you and {P} (ABN {game.abn}), an Australian company (“we”, “us”), the publisher of Rallyreign (the
          “Game”). By playing you agree to them. If you are under 18, a parent or guardian should read them with you.
        </p>
      }
    >
      <h2>1. Who can play</h2>
      <p>Anyone can download and play. The Game is not made for children under 13.</p>
      <ul>
        <li>
          <b>Under 13:</b> you can play, but you cannot buy anything, you will not see personalised ads, and alliance chat is limited to quick-chat
          phrases.
        </li>
        <li>
          <b>13 to 15:</b> purchases need a parent or guardian's approval.
        </li>
        <li>
          <b>Under 18 in the EU/EEA:</b> purchases are off by default.
        </li>
      </ul>
      <p>
        We ask your birth month and year the first time you try to buy something or use free-text chat. Please answer truthfully. If we learn an
        answer was wrong, we may change the account's age settings.
      </p>

      <h2>2. Your account</h2>
      <p>
        The Game creates an account for you automatically. You may link an email address to recover it on another device. Keep your device secure:
        anyone who can open the Game on your device can use your account. Don't sell, share or transfer your account. You can delete your account
        at any time (see <a href="/rallyreign/delete-account">Delete your account</a>).
      </p>

      <h2>3. In-game items and Crystals</h2>
      <p>
        The Game is free to play. You can buy optional items with real money through the App Store or Google Play, including <b>Crystals</b> (the
        Game's only premium currency), a season pass, a monthly card, fixed bundles, cosmetics and hero shards.
      </p>
      <ul>
        <li>
          <b>You always know what you get.</b> Nothing you buy with money or Crystals gives a random reward. The contents of every item are shown
          before you buy, with the real-money price.
        </li>
        <li>
          <b>A licence, not property.</b> Crystals and items are a limited, personal, non-transferable licence to use them in the Game. They have
          no cash value, can't be exchanged for money or sold, and can't be moved between accounts.
        </li>
        <li>
          <b>Spending limits.</b> You can set a monthly spending limit in the Game. Lowering it works at once; raising or removing it takes effect
          after 24 hours. Your purchase history is in the Game.
        </li>
        <li>
          <b>Monthly card and season pass.</b> The monthly card gives the stated Crystals daily for 30 days from purchase. A season pass covers the
          stated season only. Neither renews automatically.
        </li>
        <li>
          <b>Refunds.</b> Purchases are made through Apple or Google, and refunds are handled under their policies: Apple at{' '}
          <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a> and Google at{' '}
          <a href="https://play.google.com/store/account">play.google.com/store/account</a>. If a purchase didn't arrive or something went wrong,{' '}
          <a href="/rallyreign/support">contact us</a> and we'll fix it. If a refund is given, we remove the refunded items or Crystals from your
          account.
        </li>
        <li>
          <b>Prices</b> are set in the store and may include tax. We may change prices for future purchases.
        </li>
      </ul>

      <h2>4. Ads</h2>
      <p>
        The Game may offer optional ads you choose to watch for a small reward, capped each day. Rewards are only given when the ad finishes.
      </p>

      <h2>5. Fair play and alliance chat</h2>
      <p>Don't:</p>
      <ul>
        <li>cheat, use bots, modified clients or exploits, or tamper with the Game or our servers;</li>
        <li>buy, sell or trade accounts or items outside the Game;</li>
        <li>harass other players, share personal details, or use offensive names or messages in alliances and chat;</li>
        <li>reverse engineer the Game except where the law allows it.</li>
      </ul>
      <p>
        You can report and block players in chat, and alliance officers can hide messages and mute members. If you break these rules we may warn
        you, hide your messages, reset progress gained unfairly, or suspend or close the account. For serious or repeated breaches we may close it
        without a refund, except where the law requires one.
      </p>

      <h2>6. Changes to the Game</h2>
      <p>
        We keep improving the Game, so features, levels, items and balance will change. We will give at least 60 days' notice in the Game before
        we shut the Game down. We may end support for old app versions or devices.
      </p>

      <h2>7. Our content</h2>
      <p>
        The Game, its name, art, music, code and characters belong to {P} or our licensors. We give you a personal, non-exclusive, revocable
        licence to play the Game for non-commercial purposes on devices you own or control. You may share screenshots and videos of your own play.
      </p>

      <h2>8. Your rights under consumer law</h2>
      <p>
        Nothing in these terms removes rights you have under the law where you live that can't be excluded. For Australian consumers, our services
        come with guarantees that cannot be excluded under the Australian Consumer Law. People in the EU/EEA and UK also keep their statutory
        consumer rights, including rights for faulty digital content.
      </p>

      <h2>9. Limits on our liability</h2>
      <p>
        To the extent the law allows, the Game is provided “as is”, we aren't liable for indirect or consequential loss, and our total liability to
        you is limited to the amount you paid us in the 12 months before the claim. Where the Australian Consumer Law allows us to limit our
        liability for breach of a guarantee, we limit it to supplying the service again or paying for it to be supplied again.
      </p>

      <h2>10. Disputes and governing law</h2>
      <p>
        Please contact us first; most problems can be fixed quickly. These terms are governed by the law of Victoria, Australia. If you are a
        consumer living in another country, you also keep the protection of the mandatory laws of that country and can bring a claim in your
        local courts.
      </p>

      <h2>11. Changes to these terms</h2>
      <p>
        If we change these terms in a way that matters, we will tell you in the Game before the change takes effect. If you keep playing after
        that, the new terms apply.
      </p>

      <h2>12. Apple App Store</h2>
      <p>
        If you got the Game from Apple's App Store: these terms are between you and us, not Apple. Apple has no obligation to provide support or
        maintenance. Apple isn't responsible for any claims about the Game, including product liability, legal compliance or intellectual property
        claims. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them. You also agree to Apple's Usage
        Rules.
      </p>

      <h2>13. Contact</h2>
      <address>
        {P} (ABN {game.abn})
        <br />
        {game.address}
        <br />
        <Email />
      </address>
    </Layout>
  )
}

export function DeleteAccount() {
  return (
    <Layout
      page="delete-account"
      title="Delete your Rallyreign account"
      intro={
        <p>
          Rallyreign is published by {P} (ABN {game.abn}).
        </p>
      }
    >
      <h2>In the game (fastest)</h2>
      <p>
        Open Rallyreign, tap <b>More</b>, then <b>Delete account</b>, then <b>Delete forever</b>. Your account is deleted straight away.
      </p>

      <h2>Without the game</h2>
      <p>
        Email <Email /> with the subject <b>“Delete my Rallyreign account”</b> and your Player ID (in the game under <b>More</b>; tap it to copy). If
        you can't open the game any more, send the order number from your App Store or Google Play receipt instead. We delete the account within 7
        days and confirm by email.
      </p>

      <h2>What we delete</h2>
      <p>
        Your game progress and cloud save, your age answer and spending limit, your player name, your alliance membership and chat messages, and
        gameplay analytics. Deleting can't be undone.
      </p>

      <h2>What we keep</h2>
      <p>
        A record of each purchase (product, price, date and store transaction number) without your Player ID, for 7 years, because refund handling,
        tax and consumer law require it. Purchases can't be restored to a new account.
      </p>

      <p className="rr-questions">
        Questions: <Email /> · <a href="/rallyreign/privacy">Privacy policy</a>
      </p>
    </Layout>
  )
}
