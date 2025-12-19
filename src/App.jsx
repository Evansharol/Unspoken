import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import silentImg from "./assets/silent.png";
import openImg from "./assets/open.png";

function App() {
  const [step, setStep] = useState("welcome");
  const [moodValue, setMoodValue] = useState(50);
  const [selectedMood, setSelectedMood] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [space, setSpace] = useState(null); // "silent" | "expressive"
  const [isSignUp, setIsSignUp] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const fileInputRef = useRef(null);

  // Reset chat messages when entering chat (start fresh each time for non-logged-in users)
  useEffect(() => {
    if (step === "chat" && space) {
      setChatMessages([]);
    }
  }, [step, space]);

  const moodLabel = useMemo(() => {
    if (moodValue < 20) return "Sad";
    if (moodValue < 40) return "Reflective";
    if (moodValue < 60) return "Steady";
    if (moodValue < 80) return "Energetic";
    return "Vibrant";
  }, [moodValue]);

  const moodEmoji = useMemo(() => {
    if (moodValue < 20) return "😢";
    if (moodValue < 40) return "😔";
    if (moodValue < 60) return "🙂";
    if (moodValue < 80) return "😄";
    return "🤩";
  }, [moodValue]);

  const questionText = useMemo(() => {
    if (moodValue < 20) return "You are sad, am I right?";
    if (moodValue < 40) return "You feel reflective, am I right?";
    if (moodValue < 60) return "You feel steady, am I right?";
    if (moodValue < 80) return "You feel energetic, am I right?";
    return "You feel vibrant, am I right?";
  }, [moodValue]);

  const renderWelcome = () => (
    <div className="welcome-container">
      <div className="content">
        <h1 className="title">Unspoken</h1>

        <p className="subtitle">
          A safe space where feelings don't need words
        </p>

        <button className="start-btn" onClick={() => setStep("experience")}>
          Get Started
        </button>
      </div>
    </div>
  );

  const renderExperience = () => (
    <div className="experience">
      <nav className="top-nav">
        <span className="brand">Unspoken</span>
        <div className="nav-actions">
          <button className="signup-btn" onClick={() => { setIsSignUp(true); setShowLoginModal(true); }}>Sign Up</button>
          <button className="login-btn" onClick={() => { setIsSignUp(false); setShowLoginModal(true); }}>Login</button>
        </div>
      </nav>

      <main className="experience-body">
        <h2 className="prompt">What space do you want to express?</h2>

        <div className="card-grid">
          <div className="flip-card silent-card">
            <div className="flip-card-inner">
              <div className="flip-card-face flip-card-front">
                <img className="card-image" src={silentImg} alt="Silent & Quiet illustration" />
                <p className="card-title">Silent & Quiet</p>
              </div>
              <div className="flip-card-face flip-card-back">
                <p className="card-title">Hold it softly</p>
                <p className="card-text">
                  Gentle tones, slower breaths, and room to pause.
                </p>
                <button className="enter-btn" onClick={() => { setSpace("silent"); setStep("mood"); }}>Enter</button>
              </div>
            </div>
          </div>

          <div className="flip-card expressive-card">
            <div className="flip-card-inner">
              <div className="flip-card-face flip-card-front">
                <img className="card-image" src={openImg} alt="Open & Expressive illustration" />
                <p className="card-title">Open & Expressive</p>
              </div>
              <div className="flip-card-face flip-card-back">
                <p className="card-title">Let it flow</p>
                <p className="card-text">
                  Bright colors, honest words, and wide-open space.
                </p>
                <button className="enter-btn" onClick={() => { setSpace("expressive"); setStep("chat"); }}>Enter</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  const renderMood = () => (
    <div className="mood">
      <nav className="top-nav">
        <span className="brand">Unspoken</span>
        <div className="nav-actions">
          <button className="signup-btn" onClick={() => { setIsSignUp(true); setShowLoginModal(true); }}>Sign Up</button>
          <button className="login-btn" onClick={() => { setIsSignUp(false); setShowLoginModal(true); }}>Login</button>
        </div>
      </nav>

      <main className="mood-body">
        <h2 className="prompt">What is your mood now?</h2>

        <div className="mood-board">
          <div className="mood-slider-wrapper">
            <input
              type="range"
              min="0"
              max="100"
              value={moodValue}
              className="mood-slider"
              onChange={(e) => setMoodValue(Number(e.target.value))}
            />
            <div className="mood-emoji-thumb" style={{ left: `${moodValue}%` }}>
              <span className="emoji">{moodEmoji}</span>
            </div>
            <div className="mood-scale">
              <span>Calm</span>
              <span>Neutral</span>
              <span>Bright</span>
            </div>
          </div>

          <div className="mood-indicator">
            <p className="mood-label">{moodLabel}</p>
            <p className="mood-question">{questionText}</p>
            <button className="yes-btn" onClick={() => { setSelectedMood(moodLabel); setStep("message"); }}>Yes</button>
          </div>
        </div>
      </main>
    </div>
  );

  const renderMessage = () => {
    const messages = {
      "Sad": {
        title: "I see you're feeling sad",
        body: "It's okay to feel this way. Take a moment, breathe, and know that this feeling is temporary. You are stronger than you think."
      },
      "Reflective": {
        title: "You're in a reflective mood",
        body: "This is a beautiful time to pause and listen to yourself. Your thoughts matter, and so do your feelings. Be kind to yourself."
      },
      "Steady": {
        title: "You feel steady right now",
        body: "That's wonderful. Hold onto this balance, embrace this calm, and trust that you're exactly where you need to be."
      },
      "Energetic": {
        title: "You're feeling energetic",
        body: "This is a great energy to have. Use it wisely, share it kindly, and remember to rest when you need to."
      },
      "Vibrant": {
        title: "You're feeling vibrant and alive",
        body: "This joy radiates from within you. Celebrate this moment, share your light with others, and remember this feeling."
      }
    };

    const msg = messages[selectedMood] || messages["Steady"];

    return (
      <div className="message">
        <nav className="top-nav">
          <span className="brand">Unspoken</span>
          <div className="nav-actions">
            <button className="signup-btn" onClick={() => { setIsSignUp(true); setShowLoginModal(true); }}>Sign Up</button>
            <button className="login-btn" onClick={() => { setIsSignUp(false); setShowLoginModal(true); }}>Login</button>
          </div>
        </nav>

        <main className="message-body">
          <div className="message-board">
            <h2 className="message-title">{msg.title}</h2>
            <p className="message-text">{msg.body}</p>
            <button className="express-btn" onClick={() => { setChatMessages([]); setStep("chat"); }}>Express yourself</button>
          </div>
        </main>
      </div>
    );
  };

  const generateAIResponse = (userText) => {
    const { label, emoji } = detectEmotion(userText.toLowerCase());
    const paragraph = empathyParagraph(label);
    return { text: `${emoji} ${paragraph}`, mood: label };
  };

  const detectEmotion = (text) => {
    const map = [
      { words: ["sad", "hurt", "pain", "down", "blue"], emoji: "😢", label: "sad" },
      { words: ["worried", "anxious", "stress", "overwhelm", "panic"], emoji: "😟", label: "anxious" },
      { words: ["angry", "mad", "frustrated", "upset"], emoji: "😠", label: "angry" },
      { words: ["lonely", "alone"], emoji: "😔", label: "lonely" },
      { words: ["happy", "joy", "great", "glad", "grateful", "excited"], emoji: "😄", label: "happy" },
      { words: ["calm", "okay", "fine", "steady"], emoji: "🙂", label: "calm" }
    ];

    for (const entry of map) {
      if (entry.words.some((w) => text.includes(w))) return { emoji: entry.emoji, label: entry.label };
    }
    return { emoji: "🙂", label: "neutral" };
  };

  const empathyParagraph = (label) => {
    const responsesSilent = {
      sad: [
        "I’m sorry this feels heavy. We can move softly—no pressure, no rush. I’m here with you.",
        "It’s okay to feel low. Let’s take one gentle breath together and just be for a moment.",
        "Thank you for sharing this weight. You’re not alone right now—I’m here, quietly with you."
      ],
      anxious: [
        "Let’s slow it down—one thought at a time, one breath at a time. You’re safe here.",
        "Worry can be loud. We can sit with it gently until it softens. I’m staying with you.",
        "You don’t have to fix it all now. Being here is enough—let’s keep things simple and calm."
      ],
      angry: [
        "I can feel the heat. It’s valid. Let’s ground quietly and give the feeling room without letting it carry you away.",
        "Your anger matters because something mattered to you. We can hold it with care.",
        "If you want, we’ll sit with this feeling and gently look underneath it together."
      ],
      lonely: [
        "Loneliness can be deep. You’re not alone here—I’m with you, softly and steadily.",
        "You matter. Even in quiet moments, your presence here is seen and welcomed.",
        "We can stay in the quiet together. Share as little or as much as feels okay."
      ],
      happy: [
        "It’s lovely to feel this ease. Let it rest gently with you.",
        "Hold this soft joy—it belongs to you. I’m glad you shared it.",
        "Your light feels calm and warm. Thank you for bringing it here."
      ],
      calm: [
        "You sound steady. Let’s keep the pace gentle and grounded.",
        "This calm can carry you. It’s okay to stay here for a while.",
        "There’s quiet strength in you. We can just be here together."
      ],
      neutral: [
        "Thank you for sharing. We can stay gentle—say whatever feels okay, whenever you’re ready.",
        "I’m here with you. No perfect words needed—just honesty at your pace.",
        "Feelings don’t always have names, and that’s okay. We can sit with them together."
      ]
    };

    const responsesExpressive = {
      sad: [
        "That’s a lot to hold, and it matters. You’re not alone—let’s name it and take one kind step forward.",
        "I hear the sadness. You’re strong for sharing it. We can move through this together.",
        "Thank you for opening up. Let’s keep talking and find light you can carry."
      ],
      anxious: [
        "I hear the swirl. You’ve got this—let’s break it into small, doable steps and keep moving.",
        "That worry is real, and you’re still here. One step at a time—progress counts.",
        "We can chart a simple next step and keep momentum. I’m listening."
      ],
      angry: [
        "Your frustration makes sense. Let it out safely—then we’ll find steady ground you can stand on.",
        "Anger protects what matters. Let’s uncover that and choose a next action you trust.",
        "I’m here to keep talking—together we’ll turn heat into direction."
      ],
      lonely: [
        "Feeling alone is tough. Thanks for sharing—let’s keep talking and reconnect to what matters to you.",
        "You’re seen here. Let’s name what you need and take a step toward it.",
        "We can reach for connection, one message at a time. I’m here."
      ],
      happy: [
        "I’m glad for your spark—let’s celebrate it! What else lit you up today?",
        "Love this energy—let’s capture it and build on it.",
        "That joy is yours. Share more—I’m here for it."
      ],
      calm: [
        "Grounded and clear—great place to move from. What’s one kind next step?",
        "Steady is powerful. Let’s use it to shape something you want.",
        "You’re centered. We can explore what’s next while staying steady."
      ],
      neutral: [
        "Thanks for opening up. Share more—I’m here to listen and respond.",
        "Whatever you’re feeling is welcome. Let’s talk it through together.",
        "Even small thoughts matter. Say what’s here—I’m listening."
      ]
    };

    const variant = space === "silent" ? responsesSilent : responsesExpressive;
    const pool = variant[label] || variant.neutral;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const renderChat = () => {
    const handleSendMessage = (e) => {
      e.preventDefault();
      const input = e.target.messageInput;
      const userMessage = input.value.trim();

      if (userMessage === "") return;

      const updatedMessages = [...chatMessages, { type: "user", text: userMessage }];
      setChatMessages(updatedMessages);

      setTimeout(() => {
        const aiResponse = generateAIResponse(userMessage);
        setChatMessages(prev => [...prev, { type: "ai", text: aiResponse.text, mood: aiResponse.mood }]);
      }, 500);

      input.value = "";
      input.focus();
    };

    const handleImageUpload = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      const updatedMessages = [...chatMessages, { type: "user", image: url, text: file.name }];
      setChatMessages(updatedMessages);

      setTimeout(() => {
        const { emoji, label } = detectEmotion("");
        const paragraph = empathyParagraph(label);
        setChatMessages(prev => [...prev, { type: "ai", text: `${emoji} ${paragraph}`, mood: label }]);
      }, 500);

      e.target.value = "";
    };

    const handlePrompt = (text) => {
      setChatMessages(prev => [...prev, { type: "ai", text: `🙂 ${text}`, mood: "neutral" }]);
    };

    return (
      <div className="chat">
        <nav className="top-nav">
          <span className="brand">Unspoken</span>
          <div className="nav-actions">
            <button className="signup-btn" onClick={() => { setIsSignUp(true); setShowLoginModal(true); }}>Sign Up</button>
            <button className="login-btn" onClick={() => { setIsSignUp(false); setShowLoginModal(true); }}>Login</button>
          </div>
        </nav>

        <main className="chat-body">
          <div className="chat-container">
            <div className="chat-messages">
              {chatMessages.length === 0 && (
                <div className="chat-greeting">
                  <p>{space === "expressive" ? "Express freely—I'm here to listen and respond with care." : "Share softly when you’re ready—this is a gentle, quiet space."}</p>
                </div>
              )}
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`chat-message ${msg.type}`}>
                  <div className={`message-bubble ${msg.mood ? `mood-${msg.mood}` : ""}`}>
                    {msg.image && <img src={msg.image} alt="user shared" className="message-image" />}
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form className="chat-form" onSubmit={handleSendMessage}>
              <input
                type="text"
                name="messageInput"
                className="chat-input"
                placeholder={space === "expressive" ? "Share anything on your heart..." : "Write softly—only what feels okay..."}
                autoComplete="off"
              />
              <button type="button" className="chat-image-btn" onClick={() => fileInputRef.current?.click()}>Send Image</button>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: "none" }}
                onChange={handleImageUpload}
              />
              <button type="submit" className="chat-send">Send</button>
            </form>
          </div>

          <div className="relief-actions">
            <button className="relief-btn" onClick={() => setStep("experience")}>Felt the relief</button>
            <button className="side-option side-option-day" onClick={() => handlePrompt("I'd love to hear about your day—what stood out for you?")}>Write about your day</button>
            <button className="side-option side-option-win" onClick={() => handlePrompt("Share one small win or moment you appreciated today.")}>Share a small win</button>
          </div>
        </main>
      </div>
    );
  };

  const renderLogin = () => {
    const handleFormSubmit = (e) => {
      e.preventDefault();
      alert(isSignUp ? "Welcome! Account created." : "Welcome! Logged in successfully.");
      setShowLoginModal(false);
    };

    return (
      <div className="login-modal-overlay" onClick={(e) => {
        if (e.target === e.currentTarget) setShowLoginModal(false);
      }}>
        <div className="login-modal">
          <button className="modal-close" onClick={() => setShowLoginModal(false)}>✕</button>

          <h2 className="login-title">{isSignUp ? "Sign Up" : "Login"}</h2>
          <form className="login-form" onSubmit={handleFormSubmit}>
            {isSignUp && (
              <div className="form-group">
                <label>Name</label>
                <input type="text" placeholder="Your name" required />
              </div>
            )}

            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="your@email.com" required />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input type="password" placeholder="••••••••" required />
            </div>

            {isSignUp && (
              <div className="form-group">
                <label>Tell us about yourself</label>
                <textarea placeholder="Write something about yourself..." rows="2" required></textarea>
              </div>
            )}

            <button type="submit" className="login-submit">{isSignUp ? "Sign Up" : "Login"}</button>
            <p className="login-toggle">
              {isSignUp ? "Already a user? " : "New user? "}
              <button type="button" className="signup-link" onClick={() => setIsSignUp(!isSignUp)}>
                {isSignUp ? "Login" : "Sign Up"}
              </button>
            </p>
          </form>
        </div>
      </div>
    );
  };

  return (
    <>
      {step === "welcome" && renderWelcome()}
      {step === "experience" && renderExperience()}
      {step === "mood" && renderMood()}
      {step === "message" && renderMessage()}
      {step === "chat" && renderChat()}
      {showLoginModal && renderLogin()}
    </>
  );
}

export default App;
