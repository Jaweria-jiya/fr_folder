"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<any>(null);
  const textareaRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [inputMessage]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      content: inputMessage.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setLoading(true);

    try {
      const res = await fetch("https://bak-folder.onrender.com/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.content }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();

      const aiMessage: Message = {
        role: "assistant",
        content: data.response || data,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error:", error);

      const errorMessage: Message = {
        role: "assistant",
        content: "Error: Could not reach backend. Please check if the server is running.",
      };

      setMessages((prev) => [...prev, errorMessage]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e: any) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleInputChange = (e: any) => {
    setInputMessage(e.target.value);
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          padding: "16px 24px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.2)",
          color: "white",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "20px", fontWeight: 600 }}>
          🩺 Medical AI Assistant
        </h1>
        <p style={{ margin: "4px 0 0 0", fontSize: "14px", opacity: 0.8 }}>
          Describe your symptoms and get AI-powered medical guidance
        </p>
      </div>

      {/* Chat Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "20px",
          background: "rgba(255, 255, 255, 0.05)",
        }}
      >
        {messages.length === 0 && (
          <div
            style={{
              textAlign: "center",
              color: "white",
              opacity: 0.7,
              marginTop: "100px",
            }}
          >
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🩺</div>
            <h3 style={{ margin: "0 0 8px 0" }}>How can I help you today?</h3>
            <p>Describe your symptoms and I'll provide medical guidance</p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                message.role === "user" ? "flex-end" : "flex-start",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                maxWidth: "70%",
                padding: "12px 16px",
                borderRadius: "18px",
                background:
                  message.role === "user"
                    ? "linear-gradient(135deg, #667eea, #764ba2)"
                    : "rgba(255, 255, 255, 0.9)",
                color: message.role === "user" ? "white" : "#333",
                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
                lineHeight: "1.4",
                wordWrap: "break-word",
              }}
            >
              {message.content}
            </div>
          </div>
        ))}

        {loading && (
          <div
            style={{
              display: "flex",
              justifyContent: "flex-start",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                background: "rgba(255, 255, 255, 0.9)",
                padding: "12px 20px",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#667eea",
                  animation: "bounce 1.4s infinite ease-in-out",
                }}
              ></div>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#667eea",
                  animation: "bounce 1.4s infinite ease-in-out 0.2s",
                }}
              ></div>
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#667eea",
                  animation: "bounce 1.4s infinite ease-in-out 0.4s",
                }}
              ></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div
        style={{
          padding: "20px",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          borderTop: "1px solid rgba(255, 255, 255, 0.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "12px",
            alignItems: "flex-end",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              flex: 1,
              background: "rgba(255, 255, 255, 0.9)",
              borderRadius: "24px",
              padding: "12px 20px",
              minHeight: "52px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <textarea
              ref={textareaRef}
              value={inputMessage}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              placeholder="Describe your symptoms... (Press Enter to send)"
              style={{
                width: "100%",
                border: "none",
                outline: "none",
                resize: "none",
                background: "transparent",
                fontSize: "16px",
                lineHeight: "1.4",
                fontFamily: "inherit",
                minHeight: "28px",
                maxHeight: "76px",
                overflowY: "auto",
              }}
              rows={1}
              disabled={loading}
            />
          </div>

          <button
            onClick={sendMessage}
            disabled={loading || !inputMessage.trim()}
            style={{
              background:
                inputMessage.trim() && !loading
                  ? "linear-gradient(135deg, #667eea, #764ba2)"
                  : "rgba(255, 255, 255, 0.3)",
              color: "white",
              border: "none",
              borderRadius: "50%",
              width: "52px",
              height: "52px",
              cursor:
                inputMessage.trim() && !loading ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease",
              opacity: inputMessage.trim() && !loading ? 1 : 0.6,
            }}
          >
            {loading ? (
              <div
                style={{
                  width: "20px",
                  height: "20px",
                  border: "2px solid transparent",
                  borderTop: "2px solid white",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite",
                }}
              />
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22,2 15,22 11,13 2,9"></polygon>
              </svg>
            )}
          </button>
        </div>

        <p
          style={{
            textAlign: "center",
            color: "rgba(255, 255, 255, 0.6)",
            fontSize: "12px",
            margin: "8px 0 0 0",
          }}
        >
          This AI assistant provides general guidance only. Please consult a
          healthcare professional for medical advice.
        </p>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%,
          80%,
          100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
