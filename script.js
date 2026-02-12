// Language Data
const content = {
    en: {
        title: "calmora",
        introHeading: "ABOUT",
        introText: "This platform helps people track their emotions and improve mental well-being.",
        purposeHeading: "WHY THIS PLATFORM",
        purposeText: "Many people experience stress, anxiety and emotional pressure. This platform provides simple tools to manage emotions.",
        featuresHeading: "FEATURES",
        features: [
            "Daily Mood Selection",
            "Personalized Self-Care Tips",
            "Mood Tracking History",
            "Secure Login"
        ],
        sdgHeading: "SUPPORTS UN SDG 3",
        sdgText: "This project promotes Good Health and Well-being by encouraging emotional awareness.",
        loginBtn: "Login",
        chatHeading: "CHAT WITH US",
        sendBtn: "Send"
    },
    ta: {
        title: "Calmora",
        introHeading: "அறிமுகம்",
        introText: "இந்த தளம் உங்கள் உணர்வுகளை பதிவு செய்து மனநலத்தை மேம்படுத்த உதவுகிறது.",
        purposeHeading: "ஏன் இந்த தளம்",
        purposeText: "பலர் மன அழுத்தம் மற்றும் பதட்டத்தை அனுபவிக்கிறார்கள். இந்த தளம் உணர்வுகளை நிர்வகிக்க உதவுகிறது.",
        featuresHeading: "அம்சங்கள்",
        features: [
            "தினசரி மனநிலை தேர்வு",
            "தனிப்பயன் சுய பராமரிப்பு குறிப்புகள்",
            "மனநிலை வரலாறு",
            "பாதுகாப்பான உள்நுழைவு"
        ],
        sdgHeading: "ஐ.நா SDG 3 ஆதரவு",
        sdgText: "இந்த திட்டம் நல்ல ஆரோக்கியம் மற்றும் நலவாழ்வை ஊக்குவிக்கிறது.",
        loginBtn: "உள்நுழைவு",
        chatHeading: "எங்களுடன் பேசுங்கள்",
        sendBtn: "அனுப்பு"
    }
};

// Default Language
function setLanguage(lang) {
    document.getElementById("title").innerText = content[lang].title;
    document.getElementById("introHeading").innerText = content[lang].introHeading;
    document.getElementById("introText").innerText = content[lang].introText;
    document.getElementById("purposeHeading").innerText = content[lang].purposeHeading;
    document.getElementById("purposeText").innerText = content[lang].purposeText;
    document.getElementById("featuresHeading").innerText = content[lang].featuresHeading;
    document.getElementById("sdgHeading").innerText = content[lang].sdgHeading;
    document.getElementById("sdgText").innerText = content[lang].sdgText;
    document.getElementById("loginBtn").innerText = content[lang].loginBtn;
    document.getElementById("chatHeading").innerText = content[lang].chatHeading;
    document.getElementById("sendBtn").innerText = content[lang].sendBtn;

    const list = document.getElementById("featuresList");
    list.innerHTML = "";
    content[lang].features.forEach(item => {
        const li = document.createElement("li");
        li.innerText = item;
        list.appendChild(li);
    });
}

// Load English by default
window.onload = function () {
    setLanguage('en');
};

// Chatbot Function
function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value.toLowerCase();
    const chatArea = document.getElementById("chatArea");

    if (message === "") return;

    let reply = "I'm here to support you.";

    if (message.includes("hi") || message.includes("hello")) {
        reply = "Hello! How are you feeling today?";
    } 
    else if (message.includes("sad")) {
        reply = "I'm sorry you're feeling sad. Try taking a deep breath.";
    } 
    else if (message.includes("happy")) {
        reply = "That's wonderful! Keep smiling 😊";
    } 
    else if (message.includes("stress")) {
        reply = "Try relaxing for 5 minutes and drink some water.";
    }

    chatArea.innerHTML += "<p><b>You:</b> " + message + "</p>";
    chatArea.innerHTML += "<p><b>Bot:</b> " + reply + "</p>";

    input.value = "";
}