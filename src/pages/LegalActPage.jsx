import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  ChevronDown,
  CircleCheck,
  Landmark,
  Menu,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import './LegalActPage.scss';

const serviceGroups = {
  accounting: {
    label: 'Бухгалтерия',
    items: ['Ведение бухгалтерского учета', 'Налоговая отчетность', 'Расчет зарплаты и кадровый учет', 'Автоматизация 1С'],
  },
  legal: {
    label: 'Юридические услуги',
    items: ['Корпоративное право', 'Договорная работа', 'Сопровождение сделок', 'Налоговые и правовые споры'],
  },
  audit: {
    label: 'Аудит и анализ',
    items: ['Финансовый аудит', 'Налоговый аудит', 'Внутренний контроль', 'Диагностика бизнес-процессов'],
  },
  hr: {
    label: 'HR-консалтинг',
    items: ['Кадровое делопроизводство', 'Аудит HR-процессов', 'Разработка регламентов', 'Подбор ключевых специалистов'],
  },
};

const prices = {
  UZS: { symbol: 'сум', basic: '1 900 000', business: '3 800 000', premium: '7 500 000' },
  USD: { symbol: '$', basic: '149', business: '299', premium: '599' },
  EUR: { symbol: '€', basic: '139', business: '279', premium: '559' },
  RUB: { symbol: '₽', basic: '12 900', business: '25 900', premium: '51 900' },
  CNY: { symbol: '¥', basic: '1 090', business: '2 190', premium: '4 390' },
};

const faqs = [
  ['Нужно ли менять бухгалтера при переходе в аутсорсинг?', 'Нет. Мы берём на себя весь процесс с документами и выполняем порядок передачи данных. На первом этапе проводим бесплатную диагностику и согласуем план перехода без остановки работы бизнеса.'],
  ['Можете ли вы работать с несколькими юридическими лицами?', 'Да. Мы поддерживаем холдинги и группы компаний с общими и отдельными схемами учета, отчетности и контроля. Предлагаем единое SLA для всей структуры.'],
  ['Как быстро можно начать сотрудничество?', 'Обычно подключение занимает от 3 до 7 рабочих дней после предоставления данных. Срочные задачи начинаем рассматривать в течение одного рабочего дня.'],
  ['Что входит в ежемесячное обслуживание?', 'В зависимости от тарифа — бухгалтерский и налоговый учет, отчетность, расчет зарплаты, юридическая консультация, кадровое сопровождение и регулярный контроль рисков.'],
];

export default function LegalActPage() {
  const [activeService, setActiveService] = useState('accounting');
  const [currency, setCurrency] = useState('UZS');
  const [openFaq, setOpenFaq] = useState(0);
  const [reviewsExpanded, setReviewsExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPrices = prices[currency];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="legal-page">
      <header className="legal-header">
        <div className="legal-container legal-header__inner">
          <button className="legal-brand" type="button" onClick={() => scrollTo('top')} aria-label="На главную">
            <span className="legal-brand__mark"><Scale size={21} strokeWidth={2.2} /></span>
            <span>legalact<span>.uz</span></span>
          </button>

          <nav className={`legal-nav ${menuOpen ? 'legal-nav--open' : ''}`} aria-label="Основная навигация">
            <button type="button" onClick={() => scrollTo('services')}>Услуги</button>
            <button type="button" onClick={() => scrollTo('about')}>О нас</button>
            <button type="button" onClick={() => scrollTo('pricing')}>Тарифы</button>
            <button type="button" onClick={() => scrollTo('reviews')}>Отзывы</button>
            <button type="button" onClick={() => scrollTo('faq')}>FAQ</button>
          </nav>

          <a className="legal-button legal-button--header" href="tel:+998712001801">
            Получить консультацию
            <ArrowRight size={16} />
          </a>

          <button className="legal-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="legal-hero">
          <div className="legal-container legal-hero__grid">
            <div className="legal-hero__content">
              <div className="legal-eyebrow"><BadgeCheck size={16} /> Комплексное бизнес-сопровождение</div>
              <h1>Учет и право — под контролем экспертов</h1>
              <p>Берем на себя бухгалтерию, налоги и юридическую поддержку, чтобы вы могли уверенно развивать бизнес.</p>
              <div className="legal-hero__actions">
                <a className="legal-button" href="tel:+998712001801">Получить консультацию <ArrowRight size={17} /></a>
                <button className="legal-button legal-button--ghost" type="button" onClick={() => scrollTo('services')}>Посмотреть услуги</button>
              </div>
              <div className="legal-hero__proof">
                <div><strong>9 лет</strong><span>на рынке</span></div>
                <div><strong>2 000+</strong><span>довольных клиентов</span></div>
                <div><strong>98%</strong><span>задач решены в срок</span></div>
              </div>
            </div>

            <div className="legal-hero__visual" aria-label="Контроль бизнеса с LegalAct">
              <div className="legal-hero__dashboard">
                <div className="legal-hero__dashboard-head"><span>Финансовый контроль</span><span>●</span></div>
                <div className="legal-hero__dashboard-row"><span>Налоговая отчетность</span><strong>Принято</strong></div>
                <div className="legal-hero__dashboard-row"><span>Бухгалтерский учет</span><strong>Актуально</strong></div>
                <div className="legal-hero__dashboard-row"><span>Юридические риски</span><strong>Под контролем</strong></div>
              </div>
              <div className="legal-hero__badge">
                <span className="legal-hero__badge-icon"><ShieldCheck size={22} /></span>
                <div><strong>Защита бизнеса</strong><span>Юридически и финансово</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="legal-section" id="services">
          <div className="legal-container">
            <div className="legal-section__heading">
              <div>
                <span className="legal-kicker">Наши услуги</span>
                <h2>Решения для устойчивого бизнеса</h2>
              </div>
              <p>Работаем комплексно: закрываем финансовые, юридические и кадровые задачи в единой системе контроля.</p>
            </div>

            <div className="legal-tabs" role="tablist" aria-label="Категории услуг">
              {Object.entries(serviceGroups).map(([key, group]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeService === key}
                  className={activeService === key ? 'legal-tab legal-tab--active' : 'legal-tab'}
                  onClick={() => setActiveService(key)}
                >
                  {group.label}
                </button>
              ))}
            </div>

            <div className="legal-services">
              <div className="legal-services__list">
                {serviceGroups[activeService].items.map((item, index) => (
                  <div className="legal-service" key={item}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div><CircleCheck size={18} /><h3>{item}</h3></div>
                    <ArrowRight size={18} />
                  </div>
                ))}
              </div>
              <aside className="legal-services__aside">
                <div className="legal-services__icon">
                  {activeService === 'accounting' ? <BarChart3 /> : activeService === 'legal' ? <Scale /> : activeService === 'audit' ? <ShieldCheck /> : <Landmark />}
                </div>
                <span>Индивидуальный подход</span>
                <h3>Подберём формат сопровождения под задачи и размер вашей компании.</h3>
                <button type="button" className="legal-text-button" onClick={() => scrollTo('footer')}>Оставить заявку <ArrowRight size={16} /></button>
              </aside>
            </div>
          </div>
        </section>

        <section className="legal-section legal-section--gray" id="about">
          <div className="legal-container legal-stats">
            <div className="legal-stats__intro"><span className="legal-kicker">Нам доверяют</span><h2>Надежный партнер для бизнеса в Узбекистане</h2></div>
            <div className="legal-stat"><strong>9</strong><span>лет опыта</span></div>
            <div className="legal-stat"><strong>2 000+</strong><span>клиентов</span></div>
            <div className="legal-stat"><strong>15+</strong><span>экспертных отраслей</span></div>
          </div>
        </section>

        <section className="legal-section" id="pricing">
          <div className="legal-container">
            <div className="legal-pricing__top">
              <div><span className="legal-kicker">Тарифы</span><h2>Прозрачные условия обслуживания</h2></div>
              <div className="legal-currency" aria-label="Выбор валюты">
                {Object.keys(prices).map((code) => (
                  <button key={code} type="button" className={currency === code ? 'active' : ''} onClick={() => setCurrency(code)}>{code}</button>
                ))}
              </div>
            </div>

            <div className="legal-pricing">
              <article className="legal-plan">
                <div className="legal-plan__head"><span>Для старта</span><h3>Базовый</h3></div>
                <div className="legal-plan__price"><strong>{currentPrices.basic}</strong><span>{currentPrices.symbol}</span><small>/ месяц</small></div>
                <ul><li><CircleCheck />Бухгалтерский учет</li><li><CircleCheck />Налоговая отчетность</li><li><CircleCheck />Юридические консультации</li></ul>
                <button type="button" className="legal-button legal-button--outline">Выбрать тариф</button>
              </article>

              <article className="legal-plan legal-plan--popular">
                <div className="legal-plan__popular">Популярный</div>
                <div className="legal-plan__head"><span>Для роста</span><h3>Бизнес</h3></div>
                <div className="legal-plan__price"><strong>{currentPrices.business}</strong><span>{currentPrices.symbol}</span><small>/ месяц</small></div>
                <ul><li><CircleCheck />Все возможности Базового</li><li><CircleCheck />Кадровое сопровождение</li><li><CircleCheck />Налоговое планирование</li><li><CircleCheck />Личный менеджер</li></ul>
                <button type="button" className="legal-button">Выбрать тариф</button>
              </article>

              <article className="legal-plan">
                <div className="legal-plan__head"><span>Для масштаба</span><h3>Премиум</h3></div>
                <div className="legal-plan__price"><strong>{currentPrices.premium}</strong><span>{currentPrices.symbol}</span><small>/ месяц</small></div>
                <ul><li><CircleCheck />Все возможности Бизнес</li><li><CircleCheck />Юридическое сопровождение сделок</li><li><CircleCheck />Финансовый аудит</li><li><CircleCheck />Отчетность перед руководством</li></ul>
                <button type="button" className="legal-button legal-button--outline">Выбрать тариф</button>
              </article>
            </div>
          </div>
        </section>

        <section className="legal-section legal-section--gray" id="reviews">
          <div className="legal-container">
            <div className="legal-section__heading"><div><span className="legal-kicker">Отзывы клиентов</span><h2>Результат говорит сам за себя</h2></div></div>
            <div className="legal-reviews">
              <article className="legal-review"><div className="legal-review__rating">★★★★★</div><p>“Профессиональный подход и понятная отчетность. Команда LegalAct помогла нам закрыть накопившиеся налоговые риски и наладить учет за три месяца.”</p><div className="legal-review__author"><span>АК</span><div><strong>Алишер Каримов</strong><small>Директор, Алма Групп</small></div></div></article>
              <article className="legal-review"><div className="legal-review__rating">★★★★★</div><p>“Мы получили не просто бухгалтерскую поддержку, а надежного партнера. Каждое изменение в законодательстве специалисты объясняют доступно и заранее.”</p><div className="legal-review__author"><span>НС</span><div><strong>Нилуфар Садыкова</strong><small>CEO, Nova Retail</small></div></div></article>
              {reviewsExpanded && <article className="legal-review"><div className="legal-review__rating">★★★★★</div><p>“Сопровождение сделок и проверка контрагентов стали быстрее. Важные задачи видны в одном отчете, а решения принимаются вовремя.”</p><div className="legal-review__author"><span>ОМ</span><div><strong>Олег Мирзаев</strong><small>Финансовый директор, Tashkent Tech</small></div></div></article>}
            </div>
            <button type="button" className="legal-button legal-button--outline legal-reviews__more" onClick={() => setReviewsExpanded(!reviewsExpanded)}>{reviewsExpanded ? 'Свернуть' : 'Показать полностью'} <ChevronDown size={16} /></button>
          </div>
        </section>

        <section className="legal-section" id="faq">
          <div className="legal-container legal-faq">
            <div className="legal-faq__intro"><span className="legal-kicker">FAQ</span><h2>Ответы на частые вопросы</h2><p>Не нашли ответ? Свяжитесь с нами удобным способом.</p></div>
            <div className="legal-faq__list">
              {faqs.map(([question, answer], index) => {
                const isOpen = openFaq === index;
                return (
                  <article className={`legal-faq__item ${isOpen ? 'legal-faq__item--open' : ''}`} key={question}>
                    <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)} aria-expanded={isOpen}><span>{question}</span><ChevronDown size={20} /></button>
                    {isOpen && <p>{answer}</p>}
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="legal-footer" id="footer">
        <div className="legal-container legal-footer__inner">
          <div className="legal-footer__contact"><span className="legal-kicker">Начните сотрудничество</span><h2>Получите аудит бизнес-процессов бесплатно</h2><a className="legal-button" href="tel:+998712001801">Связаться с экспертом <ArrowRight size={17} /></a></div>
          <div className="legal-footer__brand"><div className="legal-brand legal-brand--footer"><span className="legal-brand__mark"><Scale size={21} /></span><span>legalact<span>.uz</span></span></div><p>Бухгалтерское и юридическое сопровождение бизнеса.</p><small>© 2026 LegalAct. Все права защищены.</small></div>
        </div>
      </footer>
    </div>
  );
}
