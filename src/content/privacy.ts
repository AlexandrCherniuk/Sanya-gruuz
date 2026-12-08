// Политика конфиденциальности: /privacy/ (UA + EN на одной странице).
// Страница скрыта: нет в меню, футере и sitemap, noindex. Нужна для Google OAuth (CRM) и по запросу.
// Только факты о том, что сайт реально делает. Меняя сайт (новая аналитика, новые поля формы), обнови и тут.

export type PrivacySection = { title: string; paragraphs?: string[]; items?: string[] }
export type PrivacyText = { title: string; updated: string; intro: string; sections: PrivacySection[] }

const UPDATED = '08.12.2026'

export const privacyUa: PrivacyText = {
  title: 'Політика конфіденційності',
  updated: `Оновлено: ${UPDATED}`,
  intro:
    'Ця політика пояснює, які дані збирає GR Logistics через сайт grlogistics.com.ua та пов’язані сервіси, навіщо і як ми їх використовуємо.',
  sections: [
    {
      title: 'Хто ми',
      paragraphs: [
        'GR Logistics — вантажні перевезення по Україні та за кордон. З питань щодо персональних даних пишіть на cherniukolexandr@gmail.com або телефонуйте +38 093 116 85 48.',
      ],
    },
    {
      title: 'Які дані ми отримуємо',
      items: [
        'Заявка на сайті: телефон, звідки і куди везти, а за бажанням ім’я, опис вантажу і дата.',
        'Технічні дані заявки: мова сайту, сторінка, з якої її надіслано, і рекламні мітки з посилання (наприклад, utm або gclid), якщо вони були.',
        'Аналітика: лише якщо ви натиснули «Прийняти» в банері cookie. Тоді Google Analytics збирає знеособлену статистику відвідувань.',
        'Вхід через Google у нашу CRM: ім’я, email і ті дані, доступ до яких ви підтвердили на екрані згоди Google.',
      ],
    },
    {
      title: 'Навіщо',
      items: [
        'Щоб зв’язатися з вами, розрахувати вартість і виконати перевезення.',
        'Щоб вести облік заявок у нашій CRM.',
        'Щоб розуміти, що на сайті зручно, а що ні (тільки за вашою згодою).',
      ],
      paragraphs: ['Ми не продаємо ваші дані і не надсилаємо розсилок без вашого запиту.'],
    },
    {
      title: 'Де зберігаються дані',
      paragraphs: [
        'Заявки потрапляють у Google Таблицю і повідомленням у наш Telegram-бот. Для цього ми використовуємо сервіси Google (Apps Script, Sheets, Analytics) і Telegram. Доступ до заявок мають лише працівники GR Logistics.',
      ],
    },
    {
      title: 'Дані з Google-акаунта',
      paragraphs: [
        'Дані, отримані через Google API, використовуються лише для роботи нашої CRM, не передаються третім особам, не використовуються для реклами і не продаються. Використання цих даних відповідає Google API Services User Data Policy, зокрема вимогам Limited Use. Доступ можна будь-коли відкликати в налаштуваннях свого Google-акаунта (myaccount.google.com/permissions).',
      ],
    },
    {
      title: 'Cookie',
      paragraphs: [
        'Без вашої згоди аналітичні cookie не встановлюються. Змінити рішення можна кнопкою «Cookie» внизу будь-якої сторінки сайту.',
      ],
    },
    {
      title: 'Ваші права',
      paragraphs: [
        'Ви можете попросити показати, виправити або видалити ваші дані. Напишіть на cherniukolexandr@gmail.com, і ми відповімо. Ми обробляємо дані відповідно до Закону України «Про захист персональних даних».',
      ],
    },
  ],
}

export const privacyEn: PrivacyText = {
  title: 'Privacy Policy',
  updated: `Last updated: ${UPDATED}`,
  intro:
    'This policy explains what data GR Logistics collects through grlogistics.com.ua and related services, why, and how we use it.',
  sections: [
    {
      title: 'Who we are',
      paragraphs: [
        'GR Logistics is a freight transport company operating in Ukraine and abroad. For any privacy question, email cherniukolexandr@gmail.com or call +38 093 116 85 48.',
      ],
    },
    {
      title: 'What data we receive',
      items: [
        'Quote request form: phone number, pickup and delivery locations, and optionally your name, cargo description and date.',
        'Technical details of the request: site language, the page it was sent from, and ad tags from the link (such as utm or gclid) if present.',
        'Analytics: only if you click “Accept” in the cookie banner. Google Analytics then collects aggregated visit statistics.',
        'Google sign-in to our CRM: your name, email address and the data you approve on the Google consent screen.',
      ],
    },
    {
      title: 'Why we use it',
      items: [
        'To contact you, calculate the price and carry out the transport.',
        'To keep track of requests in our CRM.',
        'To understand what works on the site (only with your consent).',
      ],
      paragraphs: ['We do not sell your data and do not send newsletters unless you ask.'],
    },
    {
      title: 'Where data is stored',
      paragraphs: [
        'Requests are saved to a Google Sheet and sent as a message to our Telegram bot. We use Google services (Apps Script, Sheets, Analytics) and Telegram for this. Only GR Logistics staff can access the requests.',
      ],
    },
    {
      title: 'Google user data',
      paragraphs: [
        'Data received through Google APIs is used only to operate our CRM. It is not shared with third parties, not used for advertising and not sold. Our use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements. You can revoke access at any time in your Google Account settings (myaccount.google.com/permissions).',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: [
        'Analytics cookies are not set without your consent. You can change your choice with the “Cookie” button at the bottom of any page.',
      ],
    },
    {
      title: 'Your rights',
      paragraphs: [
        'You can ask us to show, correct or delete your data. Email cherniukolexandr@gmail.com and we will reply. We process data in line with the Law of Ukraine “On Personal Data Protection”.',
      ],
    },
  ],
}
