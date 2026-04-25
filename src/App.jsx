import { useState } from "react";
import "./App.css";

const data = [
  {
    uni: "МАИ", uniLong: "Московский авиационный институт",
    faculty: "Институт №6 «Аэрокосмический»",
    specialization: "Проектирование ракет и ракетно-космических комплексов",
    score: 261, exams: ["Русский", "Математика", "Физика"],
    link: "https://institutes.mai.ru/",
  },
  {
    uni: "МАИ", uniLong: "Московский авиационный институт",
    faculty: "Институт №6 «Аэрокосмический»",
    specialization: "Эксплуатация и испытания аэрокосмических систем",
    score: 239, exams: ["Русский", "Математика", "Физика"],
    link: "https://institutes.mai.ru/",
  },
  {
    uni: "МАИ", uniLong: "Московский авиационный институт",
    faculty: "Институт №6 «Аэрокосмический»",
    specialization: "Инженерное дело в аэрокосмической медицине",
    score: 249, exams: ["Русский", "Математика", "Физика", "Информатика"],
    link: "https://institutes.mai.ru/",
  },
  {
    uni: "МАИ", uniLong: "Московский авиационный институт",
    faculty: "Институт №6 «Аэрокосмический»",
    specialization: "Радиоэлектронные системы летательных аппаратов",
    score: 244, exams: ["Русский", "Математика", "Физика"],
    link: "https://institutes.mai.ru/",
  },
  {
    uni: "МГТУ Баумана", uniLong: "МГТУ им. Н.Э. Баумана",
    faculty: "Факультет «Специальное машиностроение» (СМ)",
    specialization: "Космические аппараты и ракеты-носители",
    score: 279, exams: ["Русский", "Математика", "Физика"],
    link: "https://sm.bmstu.ru/faculty/departments",
  },
  {
    uni: "МГТУ Баумана", uniLong: "МГТУ им. Н.Э. Баумана",
    faculty: "Факультет «Специальное машиностроение» (СМ)",
    specialization: "Динамика и управление полётом ракет и КА",
    score: 273, exams: ["Русский", "Математика", "Физика"],
    link: "https://sm.bmstu.ru/faculty/departments",
  },
  {
    uni: "МГТУ Баумана", uniLong: "МГТУ им. Н.Э. Баумана",
    faculty: "Факультет «Специальное машиностроение» (СМ)",
    specialization: "Зенитные ракетные системы",
    score: 265, exams: ["Русский", "Математика", "Физика"],
    link: "https://sm.bmstu.ru/faculty/departments",
  },
  {
    uni: "МГТУ Баумана", uniLong: "МГТУ им. Н.Э. Баумана",
    faculty: "Факультет «Информатика и системы управления» (ИУ)",
    specialization: "Системы автоматического управления (ракеты и спутники)",
    score: 288, exams: ["Русский", "Математика", "Физика", "Информатика"],
    link: "https://bmstu.ru/faculty/iu",
  },
  {
    uni: "МГТУ Баумана", uniLong: "МГТУ им. Н.Э. Баумана",
    faculty: "Факультет «Ракетно-космическая техника» (РКТ)",
    specialization: "КА и ракеты-носители (базовая кафедра РКК «Энергия»)",
    score: 271, exams: ["Русский", "Математика", "Физика"],
    link: "https://sm.bmstu.ru/faculty/departments",
  },
  {
    uni: "МГТУ Баумана", uniLong: "МГТУ им. Н.Э. Баумана",
    faculty: "Аэрокосмический факультет (Реутов)",
    specialization: "Проектирование гиперзвуковых и беспилотных аппаратов",
    score: 237, exams: ["Русский", "Математика", "Физика"],
    link: "http://akf.bmstu.ru/",
  },
  {
    uni: "МГТУ Баумана", uniLong: "МГТУ им. Н.Э. Баумана",
    faculty: "Мытищинский филиал",
    specialization: "Информационно-вычислительные системы для космоса",
    score: 228, exams: ["Русский", "Математика", "Информатика"],
    link: "https://mf.bmstu.ru/",
  },
  {
    uni: "МФТИ", uniLong: "Московский физико-технический институт",
    faculty: "Факультет аэрокосмических технологий (ФАКТ)",
    specialization: "Прикладная математика и физика (аэрокосмос)",
    score: 294, exams: ["Русский", "Математика", "Физика"],
    link: "https://mipt.ru/",
  },
  {
    uni: "МФТИ", uniLong: "Московский физико-технический институт",
    faculty: "Факультет аэрокосмических технологий (ФАКТ)",
    specialization: "Системный анализ и управление (космические системы)",
    score: 291, exams: ["Русский", "Математика", "Физика"],
    link: "https://mipt.ru/",
  },
  {
    uni: "СПбГУ", uniLong: "Санкт-Петербургский государственный университет",
    faculty: "Математико-механический факультет",
    specialization: "Астрономия и небесная механика",
    score: 267, exams: ["Русский", "Математика", "Физика"],
    link: "https://spbu.ru/",
  },
  {
    uni: "СПбГУ", uniLong: "Санкт-Петербургский государственный университет",
    faculty: "Физический факультет",
    specialization: "Физика космоса, физика плазмы",
    score: 260, exams: ["Русский", "Математика", "Физика"],
    link: "https://spbu.ru/",
  },
  {
    uni: "СПбГУ", uniLong: "Санкт-Петербургский государственный университет",
    faculty: "Факультет прикладной математики (ПМ-ПУ)",
    specialization: "Математическое моделирование космических процессов",
    score: 289, exams: ["Русский", "Математика", "Физика", "Информатика"],
    link: "https://spbu.ru/",
  },
  {
    uni: "СПбГУ", uniLong: "Санкт-Петербургский государственный университет",
    faculty: "Институт наук о Земле",
    specialization: "Космическая геодезия и дистанционное зондирование",
    score: 242, exams: ["Русский", "Математика", "Физика"],
    link: "https://spbu.ru/",
  },
  {
    uni: "ГУАП", uniLong: "СПб государственный университет аэрокосмического приборостроения",
    faculty: "Институт аэрокосмических приборов и систем",
    specialization: "Приборостроение для космической техники",
    score: 218, exams: ["Русский", "Математика", "Физика"],
    link: "https://guap.ru/",
  },
  {
    uni: "ГУАП", uniLong: "СПб государственный университет аэрокосмического приборостроения",
    faculty: "Институт аэрокосмических приборов и систем",
    specialization: "Эксплуатация и испытания авиационной и космической техники",
    score: 224, exams: ["Русский", "Математика", "Физика"],
    link: "https://guap.ru/",
  },
  {
    uni: "ГУАП", uniLong: "СПб государственный университет аэрокосмического приборостроения",
    faculty: "Институт аэрокосмических приборов и систем",
    specialization: "Информационно-управляющие системы в космосе",
    score: 231, exams: ["Русский", "Математика", "Информатика"],
    link: "https://guap.ru/",
  },
  {
    uni: "ВОЕНМЕХ", uniLong: "БГТУ «ВОЕНМЕХ» им. Д.Ф. Устинова",
    faculty: "Факультет ракетно-космической техники (Е)",
    specialization: "Космические летательные аппараты и разгонные блоки",
    score: 247, exams: ["Русский", "Математика", "Физика"],
    link: "https://voenmeh.ru/",
  },
  {
    uni: "ВОЕНМЕХ", uniLong: "БГТУ «ВОЕНМЕХ» им. Д.Ф. Устинова",
    faculty: "Факультет ракетно-космической техники (Е)",
    specialization: "Ракетные двигатели и энергетические установки",
    score: 241, exams: ["Русский", "Математика", "Физика"],
    link: "https://voenmeh.ru/",
  },
  {
    uni: "ВОЕНМЕХ", uniLong: "БГТУ «ВОЕНМЕХ» им. Д.Ф. Устинова",
    faculty: "Факультет ракетно-космической техники (Е)",
    specialization: "Системы управления ракетно-космическими комплексами",
    score: 253, exams: ["Русский", "Математика", "Физика"],
    link: "https://voenmeh.ru/",
  },
  {
    uni: "СамУни", uniLong: "Самарский университет им. С.П. Королёва",
    faculty: "Институт авиационной и ракетно-космической техники",
    specialization: "Проектирование, производство и эксплуатация ракет и РКК",
    score: 243, exams: ["Русский", "Математика", "Физика"],
    link: "https://ssau.ru/",
  },
  {
    uni: "СамУни", uniLong: "Самарский университет им. С.П. Королёва",
    faculty: "Институт авиационной и ракетно-космической техники",
    specialization: "Самолёто- и вертолётостроение",
    score: 231, exams: ["Русский", "Математика", "Физика"],
    link: "https://ssau.ru/",
  },
  {
    uni: "СамУни", uniLong: "Самарский университет им. С.П. Королёва",
    faculty: "Институт авиационной и ракетно-космической техники",
    specialization: "Астродинамика и механика космических систем",
    score: 238, exams: ["Русский", "Математика", "Физика"],
    link: "https://ssau.ru/",
  },
  {
    uni: "СамУни", uniLong: "Самарский университет им. С.П. Королёва",
    faculty: "Институт двигателей и энергетических установок",
    specialization: "Проектирование авиационных и ракетных двигателей",
    score: 235, exams: ["Русский", "Математика", "Физика"],
    link: "https://ssau.ru/",
  },
  {
    uni: "ПНИПУ", uniLong: "Пермский национальный исследовательский политехнический университет",
    faculty: "Аэрокосмический факультет",
    specialization: "Проектирование ракет и ракетных двигателей",
    score: 221, exams: ["Русский", "Математика", "Физика"],
    link: "https://pstu.ru/",
  },
  {
    uni: "ПНИПУ", uniLong: "Пермский национальный исследовательский политехнический университет",
    faculty: "Аэрокосмический факультет",
    specialization: "Авиационные двигатели и энергетические установки",
    score: 215, exams: ["Русский", "Математика", "Физика"],
    link: "https://pstu.ru/",
  },
  {
    uni: "КАИ", uniLong: "Казанский национальный исследовательский технический университет",
    faculty: "Институт авиации, наземного транспорта и энергетики (ИАНТЭ)",
    specialization: "Проектирование ракет и ракетных двигателей",
    score: 212, exams: ["Русский", "Математика", "Физика"],
    link: "https://kai.ru/",
  },
  {
    uni: "КАИ", uniLong: "Казанский национальный исследовательский технический университет",
    faculty: "Институт авиации, наземного транспорта и энергетики (ИАНТЭ)",
    specialization: "Самолёто- и вертолётостроение",
    score: 207, exams: ["Русский", "Математика", "Физика"],
    link: "https://kai.ru/",
  },
  {
    uni: "ТПУ", uniLong: "Томский политехнический университет",
    faculty: "Инженерная школа новых производственных технологий",
    specialization: "Материаловедение для космической техники",
    score: 205, exams: ["Русский", "Математика", "Физика"],
    link: "https://tpu.ru/",
  },
  {
    uni: "ТПУ", uniLong: "Томский политехнический университет",
    faculty: "Инженерная школа компьютерных наук и робототехники",
    specialization: "Мехатроника и робототехника для космоса",
    score: 218, exams: ["Русский", "Математика", "Информатика"],
    link: "https://tpu.ru/",
  },
  {
    uni: "УрФУ", uniLong: "Уральский федеральный университет им. Б.Н. Ельцина",
    faculty: "Физико-технологический институт",
    specialization: "Ракетные комплексы и космонавтика",
    score: 233, exams: ["Русский", "Математика", "Физика"],
    link: "https://urfu.ru/",
  },
  {
    uni: "УрФУ", uniLong: "Уральский федеральный университет им. Б.Н. Ельцина",
    faculty: "Физико-технологический институт",
    specialization: "Системы управления космическими аппаратами",
    score: 241, exams: ["Русский", "Математика", "Физика"],
    link: "https://urfu.ru/",
  },
  {
    uni: "НГУ", uniLong: "Новосибирский государственный университет",
    faculty: "Физический факультет",
    specialization: "Астрофизика и физика космической плазмы",
    score: 258, exams: ["Русский", "Математика", "Физика"],
    link: "https://www.nsu.ru/",
  },
  {
    uni: "ЮУрГУ", uniLong: "Южно-Уральский государственный университет",
    faculty: "Аэрокосмический факультет",
    specialization: "Ракетные комплексы и космонавтика",
    score: 211, exams: ["Русский", "Математика", "Физика"],
    link: "https://www.susu.ru/",
  },
  {
    uni: "ЮУрГУ", uniLong: "Южно-Уральский государственный университет",
    faculty: "Аэрокосмический факультет",
    specialization: "Проектирование авиационных и ракетных двигателей",
    score: 208, exams: ["Русский", "Математика", "Физика"],
    link: "https://www.susu.ru/",
  },
  {
    uni: "СибГАУ", uniLong: "Сибирский государственный университет науки и технологий им. Решетнёва",
    faculty: "Институт космической техники и технологий",
    specialization: "Проектирование и производство космических аппаратов",
    score: 219, exams: ["Русский", "Математика", "Физика"],
    link: "https://www.sibsau.ru/",
  },
  {
    uni: "СибГАУ", uniLong: "Сибирский государственный университет науки и технологий им. Решетнёва",
    faculty: "Институт космической техники и технологий",
    specialization: "Телекоммуникационные системы и спутниковая связь",
    score: 214, exams: ["Русский", "Математика", "Физика"],
    link: "https://www.sibsau.ru/",
  },
];

const uniColors = {
  "МГТУ Баумана": "#cc3333",
  "МФТИ":     "#cc3377",
  "МАИ":      "#4477ee",
  "СПбГУ":    "#2e9e6a",
  "ГУАП":     "#7755cc",
  "ВОЕНМЕХ":  "#cc7700",
  "СамУни":   "#2288bb",
  "ПНИПУ":    "#aa44bb",
  "КАИ":      "#bb6633",
  "ТПУ":      "#337799",
  "УрФУ":     "#558833",
  "НГУ":      "#3399aa",
  "ЮУрГУ":   "#996633",
  "СибГАУ":   "#447755",
};

const uniList = ["Все", "МГТУ Баумана", "МФТИ", "МАИ", "СПбГУ", "ГУАП", "ВОЕНМЕХ", "СамУни", "ПНИПУ", "КАИ", "ТПУ", "УрФУ", "НГУ", "ЮУрГУ", "СибГАУ"];

function ScoreBadge({ score }) {
  const pct = ((score - 190) / (300 - 190)) * 100;
  const color =
    score >= 280 ? "#c0574a"
    : score >= 260 ? "#b87c2a"
    : score >= 240 ? "#8a8a3a"
    : "#3a8a5a";
  return (
    <div className="score-badge-wrap">
      <div className="score-circle" style={{ borderColor: color, color }}>
        {score}
      </div>
      <div className="score-bar-bg">
        <div className="score-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("Все");
  const [expanded, setExpanded] = useState(null);

  const filtered = data.filter((d) => filter === "Все" ? true : d.uni === filter);

  return (
    <div className="app">
      <div className="hero">
        {[...Array(40)].map((_, i) => (
          <div key={i} className="star" style={{
            width: i % 5 === 0 ? 3 : 1.5,
            height: i % 5 === 0 ? 3 : 1.5,
            opacity: Math.random() * 0.4 + 0.08,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }} />
        ))}
        <div className="hero-label">Приёмная кампания 2026</div>
        <h1 className="hero-title">
          Космические направления<br />
          <span className="hero-accent">вузов России</span>
        </h1>
        <p className="hero-sub">Проходные баллы на бюджет · Очная форма · Топ вузов страны</p>
        <div className="hero-stats">
          {[
            { label: "Программ", val: data.length },
            { label: "Вузов", val: Object.keys(uniColors).length },
            { label: "Мин. балл", val: Math.min(...data.map((d) => d.score)) },
            { label: "Макс. балл", val: Math.max(...data.map((d) => d.score)) },
          ].map((s) => (
            <div key={s.label} className="hero-stat">
              <div className="hero-stat-val">{s.val}</div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="controls">
        <div className="filter-row">
          {uniList.map((u) => {
            const accent = uniColors[u] || "#4477ee";
            const active = filter === u;
            return (
              <button
                key={u}
                className={`filter-btn${active ? " active" : ""}`}
                onClick={() => setFilter(u)}
                style={{
                  borderColor: active ? accent : "#1a1e38",
                  background: active ? `${accent}1a` : "transparent",
                  color: active ? accent : "#4a5070",
                }}
              >
                {u}
              </button>
            );
          })}
        </div>
      </div>

      <div className="table-wrap">
        <div className="table-header">
          <div>Университет</div>
          <div>Факультет</div>
          <div>Специальность</div>
          <div>Балл 2026</div>
        </div>

        {filtered.map((item, i) => {
          const isOpen = expanded === i;
          const accent = uniColors[item.uni] || "#4477ee";
          return (
            <div key={i}>
              <div
                className={`row-card${isOpen ? " open" : ""}`}
                onClick={() => setExpanded(isOpen ? null : i)}
              >
                <div className="cell-uni">
                  <div className="uni-bar" style={{ background: accent }} />
                  <div>
                    <div className="uni-name">{item.uni}</div>
                    <div className="uni-long">{item.uniLong.split(" ").slice(0, 4).join(" ")}</div>
                  </div>
                </div>
                <div className="cell-faculty">{item.faculty}</div>
                <div className="cell-spec">{item.specialization}</div>
                <ScoreBadge score={item.score} />
              </div>

              {isOpen && (
                <div className="detail-row">
                  <div className="detail-block">
                    <div className="detail-label">Вступительные экзамены</div>
                    <div className="exam-tags">
                      {item.exams.map((e) => <span key={e} className="exam-tag">{e}</span>)}
                    </div>
                  </div>
                  <div className="detail-block">
                    <div className="detail-label">Форма / Финансирование</div>
                    <span className="exam-tag">Очная · Бюджет</span>
                  </div>
                  <div className="detail-link">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="faculty-link"
                      style={{ background: `${accent}15`, borderColor: `${accent}40`, color: accent }}
                    >
                      Сайт факультета ↗
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="empty">ничего не найдено</div>
        )}
      </div>

      <div className="footer">
        Источник: приёмные комиссии вузов · Мониторинг НИУ ВШЭ · 2026
      </div>
    </div>
  );
}