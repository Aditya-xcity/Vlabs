# 🔬 VLABS – Virtual Chemistry Lab

An interactive **web-based virtual chemistry laboratory** where users can **select chemical reactions and instantly see the compound formed**.
This project is designed to make chemistry learning more **visual, interactive, and accessible** without requiring a physical lab.

---

## 🎥 Demo

Below is a short demo of the Virtual Chemistry Lab in action:

![VLABS Demo](Demo/Demo.gif)

---

## ✨ Features

* 🧪 Choose reactants and simulate chemical reactions
* ⚗️ Instantly view the resulting compound
* 📊 Reaction data managed using CSV files
* 🧠 Integrated **Periodic Table** with detailed element pages
* 💻 Clear separation of frontend and backend
* 🎓 Designed as an academic **Virtual Lab (VLAB)** project

---

## 🗂️ Project Structure

```
VLABS/
│── README.md
│── start.py                # Entry point of the application
│
├── backend/                # Backend logic
│   ├── main.py
│   └── server.py
│
├── frontend/               # Frontend UI
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── serve.py
│
├── database/               # Reaction data
│   └── reactions.csv
│
├── Demo/                   # Project demo
│   └── Demo.gif
│
├── ipc/                    # Input / Output communication files
│   ├── input.txt
│   └── output.txt
│
└── Periodic-Table-main/    # Interactive periodic table module
    ├── index.html
    ├── about.html
    ├── css/
    ├── js/
    ├── details/
    ├── images/
    └── docs/
```

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **Backend:** Python
* **Data Storage:** CSV
* **Additional Module:** Interactive Periodic Table

---

## 🚀 How to Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Aditya-xcity/Vlabs.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Vlabs/VLABS
   ```

3. Run the application:

   ```bash
   python start.py
   ```

4. Open the browser (if required) and explore the lab.

---

## 🎯 Use Cases

* School & college chemistry students
* Teachers demonstrating chemical reactions
* Beginners learning reaction outcomes interactively

---

## 📌 Future Improvements

* Add more reactions and compounds
* Improve UI/UX
* Deploy the project online
* Add reaction history and explanations

---

## 👨‍💻 Author

**Aditya Bhardwaj**
B.Tech – Computer Science Engineering

---

⭐ If you like this project, don’t forget to star the repository!
