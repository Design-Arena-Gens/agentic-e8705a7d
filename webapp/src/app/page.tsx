"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type ToneOption = {
  id: string;
  label: string;
  phrase: string;
  description: string;
};

type DialectOption = {
  id: string;
  label: string;
  greeting: string;
  description: string;
  spotlight: string;
};

const toneOptions: ToneOption[] = [
  {
    id: "formal",
    label: "رسمي",
    phrase: "يسعدني التواصل معك وأتطلع إلى تعاون مثمر.",
    description: "استخدمها في المخاطبات المهنية أو عند كتابة بريد إلكتروني رسمي.",
  },
  {
    id: "warm",
    label: "ودّي",
    phrase: "مشتاقين لك، طمني عنك!",
    description: "تحية مليئة بالمشاعر والدفء للأهل والأصدقاء المقربين.",
  },
  {
    id: "neutral",
    label: "خفيف",
    phrase: "كيف الأحوال؟ أتمنى أن يكون يومك لطيفاً.",
    description: "أسلوب مناسب للمناسبات العامة أو الأحاديث القصيرة اليومية.",
  },
  {
    id: "celebratory",
    label: "احتفالي",
    phrase: "يا أهلاً ومرحباً، نوّرت المكان!",
    description: "مثالية عند استقبال ضيف أو الترحيب بشخص بعد غياب طويل.",
  },
];

const dialectOptions: DialectOption[] = [
  {
    id: "msa",
    label: "عربية فصحى",
    greeting: "مرحباً بك",
    description: "لهجة محايدة ومفهومة في كل الدول العربية، مناسبة للمواقف الرسمية.",
    spotlight: "تضيف الفصحى لمسة رسمية ومحترفة وتناسب الكتابة أو الحديث أمام جمع.",
  },
  {
    id: "levant",
    label: "شامية",
    greeting: "مرحبا يا غالي",
    description: "خيارات شامية مستوحاة من سوريا ولبنان والأردن وفلسطين.",
    spotlight: "الجرس المحبب لكلمة «يا غالي» يوصل اهتماماً ووداً فورياً.",
  },
  {
    id: "gcc",
    label: "خليجية",
    greeting: "هلا والله",
    description: "لهجة الخليج العربي، عمليّة وسريعة وتمنح شعوراً بالترحاب.",
    spotlight: "تعبير «هلا والله» قصير لكنه يعكس دفئاً وشهامة أهل الخليج.",
  },
  {
    id: "maghreb",
    label: "مغاربية",
    greeting: "أهلاً وسهلاً بيك",
    description: "تستمد طابعها من لهجات المغرب العربي مع نكهة محلية مميزة.",
    spotlight: "تمنحك فرصة لإظهار الاهتمام بالهوية المتنوعة لشمال أفريقيا.",
  },
];

type Tip = {
  id: string;
  text: string;
};

const quickTips: Tip[] = [
  {
    id: "tone",
    text: "ابدأ التحية بالابتسامة، فالنبرة الإيجابية تُستشعر حتى عبر الرسائل.",
  },
  {
    id: "name",
    text: "أضف اسم الشخص بعد التحية لتجعلها أكثر خصوصية وتأثيراً.",
  },
  {
    id: "question",
    text: "تذكّر أن تضيف سؤالاً بسيطاً مثل «كيفك اليوم؟» لتفتح باب الحوار.",
  },
];

export default function Home() {
  const [selectedTone, setSelectedTone] = useState<ToneOption>(toneOptions[0]);
  const [selectedDialect, setSelectedDialect] = useState<DialectOption>(
    dialectOptions[0],
  );

  const composedGreeting = useMemo(() => {
    return `${selectedDialect.greeting}! ${selectedTone.phrase}`;
  }, [selectedDialect, selectedTone]);

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.badge}>مرحبا</span>
        <h1 className={styles.title}>اختَر التحية العربية التي تعكس نبرتك</h1>
        <p className={styles.subtitle}>
          اجمع بين الأسلوب واللهجة المناسبة لتصوغ تحية تعبّر عنك وعن الشخص
          الذي تخاطبه، سواء كنت تكتب رسالة رسمية أو تستقبل ضيفاً عزيزاً.
        </p>
      </header>

      <section className={styles.grid}>
        <article className={styles.card}>
          <h2 className={styles.cardTitle}>1. اختر الأسلوب</h2>
          <p className={styles.cardIntro}>
            حدّد النبرة التي تود إيصالها. سنقترح لك العبارة المناسبة تلقائياً.
          </p>
          <div className={styles.optionList} role="list">
            {toneOptions.map((tone) => {
              const isActive = tone.id === selectedTone.id;
              return (
                <button
                  key={tone.id}
                  type="button"
                  onClick={() => setSelectedTone(tone)}
                  className={`${styles.optionButton} ${
                    isActive ? styles.optionButtonActive : ""
                  }`}
                  aria-pressed={isActive}
                >
                  <span className={styles.optionLabel}>{tone.label}</span>
                  <span className={styles.optionDescription}>
                    {tone.description}
                  </span>
                </button>
              );
            })}
          </div>
        </article>

        <article className={styles.card}>
          <h2 className={styles.cardTitle}>2. اختر اللهجة</h2>
          <p className={styles.cardIntro}>
            اجعل التحية أقرب للمستمع عبر اختيار لهجة تعبّر عن خلفيتك أو خلفيته.
          </p>
          <div className={styles.optionList} role="list">
            {dialectOptions.map((dialect) => {
              const isActive = dialect.id === selectedDialect.id;
              return (
                <button
                  key={dialect.id}
                  type="button"
                  onClick={() => setSelectedDialect(dialect)}
                  className={`${styles.optionButton} ${
                    isActive ? styles.optionButtonActive : ""
                  }`}
                  aria-pressed={isActive}
                >
                  <span className={styles.optionLabel}>{dialect.label}</span>
                  <span className={styles.optionDescription}>
                    {dialect.description}
                  </span>
                </button>
              );
            })}
          </div>
        </article>

        <article className={`${styles.card} ${styles.resultCard}`}>
          <h2 className={styles.cardTitle}>تحيتك الجاهزة</h2>
          <p className={styles.cardIntro}>
            انسخ العبارة التالية أو عدّلها لتلائم اللحظة التي تعيشها الآن.
          </p>
          <div className={styles.resultBubble}>
            <p className={styles.resultText}>{composedGreeting}</p>
          </div>
          <div className={styles.resultDetails}>
            <h3 className={styles.resultHeading}>لماذا هذا الاختيار؟</h3>
            <p className={styles.resultSpotlight}>
              {selectedDialect.spotlight}
            </p>
            <p className={styles.resultTone}>{selectedTone.description}</p>
          </div>
        </article>

        <aside className={`${styles.card} ${styles.tipCard}`}>
          <h2 className={styles.cardTitle}>نصائح سريعة</h2>
          <ul className={styles.tipList}>
            {quickTips.map((tip) => (
              <li key={tip.id} className={styles.tipItem}>
                {tip.text}
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
