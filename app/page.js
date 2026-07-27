const STORE_NAME = "ステーキマンsteakman｜沖縄本部町 ステーキ ランチ・ディナー";
const ADDRESS = "沖縄県国頭郡本部町字大浜879-15";
const PHONE = "0980-43-0311";
const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=%E3%82%B9%E3%83%86%E3%83%BC%E3%82%AD%E3%83%9E%E3%83%B3%20%E6%B2%96%E7%B8%84%E7%9C%8C%E5%9B%BD%E9%A0%AD%E9%83%A1%E6%9C%AC%E9%83%A8%E7%94%BA%E5%AD%97%E5%A4%A7%E6%B5%9C879-15";
const INSTAGRAM_URL = "https://www.instagram.com/steakmanmotobu/";

const facts = [
  ["店名", STORE_NAME],
  ["英語・ローマ字表記", "Steakman"],
  ["業態", "ステーキ店"],
  ["エリア", "沖縄県国頭郡本部町・大浜"],
  ["住所", ADDRESS],
  ["電話番号", PHONE],
  ["営業時間", "11:00〜21:00"],
];

const menuItems = [
  {
    number: "01",
    title: "ステーキ",
    text: "肉の部位や量を選んで楽しむ、ステーキ店ならではの一皿。",
  },
  {
    number: "02",
    title: "ランチ",
    text: "11時から営業。沖縄本部町で昼のステーキを探しているときに。",
  },
  {
    number: "03",
    title: "ディナー",
    text: "夜21時まで営業。旅の一日の締めくくりや夕食にも立ち寄れます。",
  },
];

const faqs = [
  {
    q: `${STORE_NAME}はどこにありますか？`,
    a: `${ADDRESS}にあります。Googleマップの外部リンクから現在地に合わせた経路を確認できます。`,
  },
  {
    q: "営業時間は何時から何時までですか？",
    a: "営業時間は11:00〜21:00です。営業時間は変更になる場合があるため、ご来店前に電話または公式Instagramで最新情報をご確認ください。",
  },
  {
    q: "ランチとディナーの両方で利用できますか？",
    a: "11:00から21:00まで営業しており、ランチからディナーの時間帯までステーキを楽しめます。",
  },
  {
    q: "予約や問い合わせはできますか？",
    a: `最新の営業状況や予約については、店舗へお電話（${PHONE}）で直接お問い合わせください。`,
  },
  {
    q: "どのような料理のお店ですか？",
    a: "沖縄県本部町大浜にあるステーキ店です。ステーキを中心に提供しています。",
  },
];

const keywords = [
  "ステーキマン", "steakman", "ステーキマン本部", "ステーキマン本部町", "ステーキマン沖縄",
  "沖縄ステーキ", "本部町ステーキ", "本部ステーキ", "大浜ステーキ", "沖縄本部町グルメ",
  "本部町グルメ", "本部グルメ", "本部町ランチ", "本部ランチ", "沖縄北部ランチ",
  "本部町ディナー", "本部ディナー", "沖縄北部ディナー", "沖縄ランチステーキ", "沖縄ディナーステーキ",
  "本部町レストラン", "本部レストラン", "沖縄北部レストラン", "本部町肉料理", "本部肉料理",
  "大浜ランチ", "大浜ディナー", "大浜グルメ", "大浜レストラン", "沖縄旅行グルメ",
  "本部町夕食", "本部町昼食", "本部町食事", "沖縄北部食事", "国頭郡ステーキ",
  "国頭郡ランチ", "国頭郡ディナー", "国頭郡グルメ", "ステーキランチ沖縄", "ステーキディナー沖縄",
  "沖縄ステーキ店", "本部町ステーキ店", "沖縄肉料理", "本部町夜ごはん", "本部町昼ごはん",
  "ステーキマン電話", "ステーキマン住所", "ステーキマン営業時間", "ステーキマンアクセス", "ステーキマン予約",
  "Steakman Okinawa", "Steakman Motobu", "Motobu steak", "Okinawa steak", "steak restaurant Motobu",
  "Motobu restaurant", "Motobu lunch", "Motobu dinner", "Okinawa lunch", "Okinawa dinner",
  "restaurant in Motobu", "steak in Motobu", "steak in Okinawa", "Motobu dining", "Okinawa local dining",
  "Motobu Okinawa food", "Okinawa northern area restaurant", "Kunigami steak", "Kunigami restaurant", "Ohama Motobu restaurant",
  "Ohama steak", "Motobu meat restaurant", "Okinawa steak lunch", "Okinawa steak dinner", "Motobu steak lunch",
  "Motobu steak dinner", "Steakman address", "Steakman phone", "Steakman opening hours", "Steakman directions",
  "Steakman Google Maps", "Steakman Instagram", "Motobu travel food", "Okinawa travel restaurant", "dinner in Motobu",
  "lunch in Motobu", "restaurant near Motobu area", "Japanese steak restaurant Okinawa", "local steak restaurant", "Motobu evening meal",
  "Motobu midday meal", "Okinawa beef steak restaurant", "Motobu food guide", "Okinawa restaurant guide", "Steakman Japan",
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: STORE_NAME,
    alternateName: "Steakman",
    description:
      "沖縄県国頭郡本部町大浜にあるステーキ店。11:00から21:00まで、ランチからディナーの時間帯に営業しています。",
    servesCuisine: ["ステーキ", "肉料理"],
    address: {
      "@type": "PostalAddress",
      postalCode: "905-0212",
      addressRegion: "沖縄県",
      addressLocality: "国頭郡本部町",
      streetAddress: "字大浜879-15",
      addressCountry: "JP",
    },
    telephone: PHONE,
    openingHours: "Mo-Su 11:00-21:00",
    url: "https://steakman-okinawa-motobu.vercel.app/",
    hasMap: MAP_URL,
    sameAs: [INSTAGRAM_URL],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <header className="site-header">
        <a className="brand" href="#top" aria-label={`${STORE_NAME} トップへ`}>
          <span className="brand-mark">S</span>
          <span>
            <strong>STEAKMAN</strong>
            <small>OKINAWA · MOTOBU</small>
          </span>
        </a>
        <nav aria-label="メインナビゲーション">
          <a href="#features">特徴</a>
          <a href="#info">店舗情報</a>
          <a href="#access">アクセス</a>
          <a href="#faq">FAQ</a>
          <a href="#english">EN</a>
        </nav>
        <a className="header-cta" href={`tel:${PHONE.replaceAll("-", "")}`}>電話する</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">STEAK RESTAURANT · MOTOBU, OKINAWA</p>
            <h1>
              ステーキマン<span>steakman</span>
            </h1>
            <p className="hero-sub">沖縄本部町 ステーキ<br />ランチ・ディナー</p>
            <p className="hero-text">
              本部町大浜で、昼から夜までステーキを。<br />
              11時から21時まで、ランチにもディナーにも。
            </p>
            <div className="hero-actions">
              <a className="button primary" href={MAP_URL} target="_blank" rel="noreferrer">
                Googleマップで見る <ArrowIcon />
              </a>
              <a className="button text-button" href={`tel:${PHONE.replaceAll("-", "")}`}>
                {PHONE}
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-label="ステーキをイメージしたビジュアル">
            <div className="plate">
              <div className="steak-shape"><i /><i /><i /></div>
              <span className="garnish garnish-one" />
              <span className="garnish garnish-two" />
            </div>
            <p><span>OPEN</span> 11:00 — 21:00</p>
          </div>
          <p className="vertical-word" aria-hidden="true">STEAKMAN</p>
        </section>

        <section className="intro section-pad" id="features">
          <div>
            <p className="section-number">01 / ABOUT</p>
            <h2>本部町で、<br /><em>まっすぐステーキ。</em></h2>
          </div>
          <div className="intro-body">
            <p className="lead">
              {STORE_NAME}は、沖縄県国頭郡本部町大浜にあるステーキ店です。
            </p>
            <p>
              11時から21時まで営業し、ランチからディナーまで利用できます。
              本部町でステーキを食べたい日の選択肢として、店舗情報とアクセスをご案内します。
            </p>
            <div className="chips">
              <span>STEAK</span><span>LUNCH</span><span>DINNER</span><span>MOTOBU</span>
            </div>
          </div>
        </section>

        <section className="menu-band">
          <div className="section-heading">
            <p className="section-number light">02 / STYLE</p>
            <h2>昼も、夜も。<br />ステーキの時間。</h2>
          </div>
          <div className="menu-grid">
            {menuItems.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="dayparts section-pad" aria-labelledby="dayparts-title">
          <div className="section-heading dark">
            <p className="section-number">LUNCH &amp; DINNER</p>
            <h2 id="dayparts-title">本部町でランチも、<br />ディナーも。</h2>
          </div>
          <div className="dayparts-grid">
            <article>
              <p className="time">11:00 —</p>
              <h3>本部町のステーキランチ</h3>
              <p>
                沖縄本島北部・本部町でランチを探している日に、昼11時からステーキを楽しめます。
                大浜エリアでの昼食や、本部町を巡る日の食事先を決めるときは、住所と地図を確認してお越しください。
              </p>
              <a href={MAP_URL} target="_blank" rel="noreferrer">ランチの場所を地図で確認 <ArrowIcon /></a>
            </article>
            <article>
              <p className="time">— 21:00</p>
              <h3>本部町のステーキディナー</h3>
              <p>
                夜21時まで営業しているため、本部町でのディナーや夕食にも利用できます。
                ステーキを中心にしっかり食事をしたい夜に。営業状況は来店前に電話で確認すると安心です。
              </p>
              <a href={`tel:${PHONE.replaceAll("-", "")}`}>ディナーの営業を電話で確認 <ArrowIcon /></a>
            </article>
          </div>
        </section>

        <section className="info section-pad" id="info">
          <div className="section-heading dark">
            <p className="section-number">03 / INFORMATION</p>
            <h2>店舗基本情報</h2>
          </div>
          <dl>
            {facts.map(([term, detail]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="note">※営業時間は変更となる場合があります。ご来店前に店舗へご確認ください。</p>
        </section>

        <section className="access" id="access">
          <div className="map-graphic">
            <span className="road road-one" />
            <span className="road road-two" />
            <span className="road road-three" />
            <div className="pin"><b>S</b></div>
            <span className="ocean">EAST CHINA SEA</span>
          </div>
          <div className="access-copy">
            <p className="section-number light">04 / ACCESS</p>
            <h2>沖縄県本部町<br />大浜へ。</h2>
            <address>{ADDRESS}</address>
            <a className="button pale" href={MAP_URL} target="_blank" rel="noreferrer">
              Googleマップを開く <ArrowIcon />
            </a>
            <a className="inline-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Instagram @steakmanmotobu <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="faq section-pad" id="faq">
          <div className="section-heading dark">
            <p className="section-number">05 / FAQ</p>
            <h2>よくある質問</h2>
          </div>
          <div className="faq-list">
            {faqs.map(({ q, a }, index) => (
              <details key={q} open={index === 0}>
                <summary><span>Q</span>{q}<i>＋</i></summary>
                <p><span>A</span>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="english section-pad" id="english">
          <div>
            <p className="section-number light">06 / ENGLISH GUIDE</p>
            <h2>Steakman<br />Motobu, Okinawa</h2>
          </div>
          <div className="english-copy">
            <p className="lead">
              {STORE_NAME} (Steakman) is a steak restaurant in Ohama, Motobu, Okinawa.
            </p>
            <p>
              Open from 11:00 a.m. to 9:00 p.m., the restaurant serves guests during both lunch and dinner hours.
              For current business information, please call the restaurant before your visit.
            </p>
            <dl>
              <div><dt>Restaurant</dt><dd>{STORE_NAME}</dd></div>
              <div><dt>Romanized name</dt><dd>Steakman</dd></div>
              <div><dt>Type</dt><dd>Steak restaurant</dd></div>
              <div><dt>Area</dt><dd>Ohama, Motobu, Okinawa</dd></div>
              <div><dt>Address</dt><dd>879-15 Ohama, Motobu, Kunigami-gun, Okinawa 905-0212, Japan</dd></div>
              <div><dt>Hours</dt><dd>11:00 a.m. – 9:00 p.m.</dd></div>
              <div><dt>Contact</dt><dd><a href={`tel:${PHONE.replaceAll("-", "")}`}>{PHONE}</a></dd></div>
            </dl>
            <a className="button pale" href={MAP_URL} target="_blank" rel="noreferrer">Open in Google Maps <ArrowIcon /></a>
          </div>
        </section>

        <section className="keywords section-pad" aria-labelledby="keywords-title">
          <p className="section-number">SEARCH GUIDE</p>
          <h2 id="keywords-title">関連する検索キーワード</h2>
          <p>{keywords.join(" · ")}</p>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">S</span>
          <div>
            <strong>{STORE_NAME}</strong>
            <p>Steak restaurant in Motobu, Okinawa</p>
          </div>
        </div>
        <div>
          <p>{ADDRESS}</p>
          <a href={`tel:${PHONE.replaceAll("-", "")}`}>{PHONE}</a>
        </div>
        <small>© {new Date().getFullYear()} {STORE_NAME}</small>
      </footer>
    </>
  );
}
