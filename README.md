# Material UI React App

## 🧩 Опис

Цей проєкт демонструє інтеграцію бібліотеки компонентів **Material UI** у React-додаток, створений за допомогою **Vite**. Мета — реалізувати адаптивний інтерфейс із використанням готових компонентів, валідації форм через **Formik + Yup**, та забезпечити чисту структуру коду.

---

## 🚀 Технології

- React + Vite
- Material UI
- Formik + Yup (валідація форм)
- JavaScript (ES6+)

---

## 📦 Встановлення

- Клонувати репозиторій:

git clone https://github.com/OleksandrGulak/48.git
cd material-ui-react-app

- Встановити залежності:
npm install

- npm install @mui/material @emotion/react @emotion/styled
  npm install formik yup

- Запустити проєкт:
npm run dev


```
📁 Структура проєкту
my-react-app/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Form.jsx
│   │   └── Card.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── README.md
└── ...
```


## 🧪 Тестування
- Всі компоненти імпортовані в App.jsx
- Форма є контрольованою, з валідацією через Yup
- Після надсилання дані виводяться в консоль
- Компоненти адаптивні та стилізовані через Material UI
