import React, { useState, useEffect } from 'react';
import './Chat.css';

const Chat = () => {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Widjdane Chouali",
      topic: "Math Tutoring",
      lastMessage: "Can we schedule for tomorrow at 3 PM?",
      unread: false,
      active: true,
      isNew: false
    },
    {
      id: 2,
      name: "Yousra Bedjghit",
      topic: "Cooking Lessons",
      lastMessage: "I'll bring the ingredients!",
      unread: true,
      active: false,
      isNew: false
    },
    {
      id: 3,
      name: "Amanda Mameri",
      topic: "Guitar Lessons",
      lastMessage: "What's your availability next week?",
      unread: false,
      active: false,
      isNew: false
    }
  ]);

  const [currentChat, setCurrentChat] = useState({
    name: "Widjdane Chouali",
    status: "Online",
    messages: [
      { id: 1, text: "Hi! I need help with algebra for my upcoming exam.", time: "10:30 AM", isMe: false },
      { id: 2, text: "Hello! I'd be happy to help with algebra. What specific topics are you struggling with?", time: "10:32 AM", isMe: true },
      { id: 3, text: "Mostly quadratic equations and functions. I have my exam next week.", time: "10:33 AM", isMe: false },
      { id: 4, text: "Perfect! I can help you with that. I charge 20 coins per hour session. Are you available tomorrow?", time: "10:35 AM", isMe: true },
      { id: 5, text: "That works for me! Can we schedule for tomorrow at 3 PM?", time: "10:36 AM", isMe: false }
    ]
  });

  const [isTyping, setIsTyping] = useState(false);
  const [messageInput, setMessageInput] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); 

  // Search handler function
  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  // Filter conversations based on search
  const filteredConversations = conversations.filter(conversation => 
    conversation.name.toLowerCase().includes(searchTerm) ||
    conversation.topic.toLowerCase().includes(searchTerm) ||
    conversation.lastMessage.toLowerCase().includes(searchTerm)
  );

  // hadi beh yokhrjo l new conversations in real timing, 3fsa khfifa drifa
  useEffect(() => {
    const messageInterval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every 20 seconds
        simulateNewMessage();
      }
    }, 20000);

    const newConversationInterval = setInterval(() => {
      if (Math.random() > 0.8) { // 20% chance every 60 seconds
        simulateNewConversation();
      }
    }, 60000);

    return () => { // To clean up any ongoing processes to prevent memory leaks
      clearInterval(messageInterval);
      clearInterval(newConversationInterval);
    };
  }, []);

  const simulateNewMessage = () => {
    const messageOptions = [
      "Are you available this weekend?",
      "What's your rate for private lessons?",
      "Can we reschedule our session?",
      "I have a few more questions about the material",
      "Do you offer group sessions?",
      "What materials should I bring?",
      "Can you help me with advanced topics too?",
      "Do you have any availability in the evenings?"
    ];
    
    const randomMessage = messageOptions[Math.floor(Math.random() * messageOptions.length)];
    
    const newMessage = {
      id: Date.now(),  //returns the current timestamp in milliseconds we use it to create a uniqueID for each message
      text: randomMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: false
    };

    setCurrentChat(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage]
    }));

    // Update last message in conversations list
    setConversations(prev => prev.map(conv => 
      conv.name === currentChat.name 
        ? { ...conv, lastMessage: randomMessage, unread: true }
        : conv
    ));

    // Show typing indicator briefly
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1500);
  };

  const simulateNewConversation = () => {
    const newUsers = [
      { 
        name: "Cristiano Ronaldo", 
        topic: "Football Training", 
        lastMessage: "I need help improving my free kick techniques!" 
      },
      { 
        name: "Sifou", 
        topic: "Programming Help", 
        lastMessage: "Can you help me with JavaScript projects?" 
      },
      { 
        name: "Lina Mouhoub", 
        topic: "French Lessons", 
        lastMessage: "Bonjour! I need help with conversation practice" 
      },
      { 
        name: "Karim Benzema", 
        topic: "Fitness Coaching", 
        lastMessage: "Looking for personalized training sessions" 
      }
    ];
    
    const randomUser = newUsers[Math.floor(Math.random() * newUsers.length)];
    const newConversation = {
      id: Date.now(),
      name: randomUser.name,
      topic: randomUser.topic,
      lastMessage: randomUser.lastMessage,
      unread: true,
      active: false,
      isNew: true
    };

    setConversations(prev => [newConversation, ...prev.slice(0, 4)]); // Keep max 5 conversations

    // Remove the 'new' flag after animation completes
    setTimeout(() => {
      setConversations(prev => prev.map(conv => 
        conv.id === newConversation.id ? { ...conv, isNew: false } : conv
      ));
    }, 2000);
  };

  const handleSendMessage = (e) => {
    if (e.key === 'Enter' && messageInput.trim()) {
      const newMessage = {
        id: Date.now(),
        text: messageInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true
      };

      setCurrentChat(prev => ({
        ...prev,
        messages: [...prev.messages, newMessage]
      }));

      // Update last message in conversations list
      setConversations(prev => prev.map(conv => 
        conv.name === currentChat.name 
          ? { ...conv, lastMessage: messageInput, unread: false }
          : conv
      ));

      setMessageInput('');

      // Simulate realistic reply after a delay
      setTimeout(() => {
        const replyOptions = [
          "That works for me! What's your location?",
          "Perfect! I'll prepare the materials for our session",
          "Great! Don't forget to bring your notebook",
          "I'll send you the meeting link 10 minutes before",
          "Looking forward to our session!",
          "Can you send me the topics you want to cover?",
          "I have some practice exercises ready for you",
          "Let me know if you have any questions before we start"
        ];
        
        const randomReply = replyOptions[Math.floor(Math.random() * replyOptions.length)];
        
        const replyMessage = {
          id: Date.now() + 1,
          text: randomReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isMe: false
        };

        setCurrentChat(prev => ({
          ...prev,
          messages: [...prev.messages, replyMessage]
        }));

        setConversations(prev => prev.map(conv => 
          conv.name === currentChat.name 
            ? { ...conv, lastMessage: randomReply, unread: true }
            : conv
        ));

        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 2000);
      }, 3000);
    }
  };

  const handleConversationClick = (conversation) => {
    setConversations(prev => prev.map(conv => ({
      ...conv,
      active: conv.id === conversation.id,
      unread: conv.id === conversation.id ? false : conv.unread
    })));

    // Switch to the clicked conversation with realistic messages
    const conversationMessages = {
      "Widjdane Chouali": [
        { id: 1, text: "Hi! I need help with algebra for my upcoming exam.", time: "10:30 AM", isMe: false },
        { id: 2, text: "Hello! I'd be happy to help with algebra. What specific topics are you struggling with?", time: "10:32 AM", isMe: true },
        { id: 3, text: "Mostly quadratic equations and functions. I have my exam next week.", time: "10:33 AM", isMe: false },
        { id: 4, text: "Perfect! I can help you with that. I charge 20 coins per hour session. Are you available tomorrow?", time: "10:35 AM", isMe: true },
        { id: 5, text: "That works for me! Can we schedule for tomorrow at 3 PM?", time: "10:36 AM", isMe: false }
      ],
      "Yousra Bedjghit": [
        { id: 1, text: "Hi! I'd love to learn how to make traditional Moroccan dishes.", time: "09:15 AM", isMe: false },
        { id: 2, text: "Hello Yousra! I'd be delighted to teach you. Do you have any specific dishes in mind?", time: "09:17 AM", isMe: true },
        { id: 3, text: "I'd like to start with tagine and couscous. What ingredients will we need?", time: "09:18 AM", isMe: false },
        { id: 4, text: "Great choices! I'll send you the ingredient list. Sessions are 25 coins each.", time: "09:20 AM", isMe: true },
        { id: 5, text: "Perfect! I'll bring the ingredients!", time: "09:21 AM", isMe: false }
      ],
      "Amanda Mameri": [
        { id: 1, text: "Hello! I'm interested in beginner guitar lessons.", time: "11:45 AM", isMe: false },
        { id: 2, text: "Hi Amanda! I teach guitar to all levels. Do you have any musical experience?", time: "11:47 AM", isMe: true },
        { id: 3, text: "None at all, complete beginner. I've always wanted to learn!", time: "11:48 AM", isMe: false },
        { id: 4, text: "No problem! I love teaching beginners. I charge 30 coins per hour session.", time: "11:50 AM", isMe: true },
        { id: 5, text: "What's your availability next week?", time: "11:51 AM", isMe: false }
      ],
      "Cristiano Ronaldo": [
        { id: 1, text: "Hello! I need to improve my free kick technique for the next season.", time: "02:15 PM", isMe: false },
        { id: 2, text: "Wow, Cristiano! I'd be honored to help. What specific areas are you looking to improve?", time: "02:16 PM", isMe: true },
        { id: 3, text: "Mainly accuracy from 25-30 meters. I want to increase my conversion rate.", time: "02:17 PM", isMe: false },
        { id: 4, text: "I can definitely help with that! I have specialized training drills. Sessions are 50 coins each.", time: "02:19 PM", isMe: true },
        { id: 5, text: "Perfect! When can we start training?", time: "02:20 PM", isMe: false }
      ],
      "Sifou": [
        { id: 1, text: "Hi! I need help with my JavaScript projects for school.", time: "03:45 PM", isMe: false },
        { id: 2, text: "Hello Sifou! I'd be happy to help with JavaScript. What kind of projects are you working on?", time: "03:47 PM", isMe: true },
        { id: 3, text: "Mostly React components and API integration. I'm struggling with state management.", time: "03:48 PM", isMe: false },
        { id: 4, text: "I can help you with that! I charge 35 coins per session for programming help.", time: "03:50 PM", isMe: true },
        { id: 5, text: "Great! Do you have time this weekend?", time: "03:51 PM", isMe: false }
      ]
    };

    setCurrentChat(prev => ({
      ...prev,
      name: conversation.name,
      messages: conversationMessages[conversation.name] || prev.messages,
      status: Math.random() > 0.3 ? "Online" : "Offline"
    }));
  };

  return (
    <div className="chat-container">
      {/* Sidebar - Conversations List */}
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">        
          <div className="chat-subtitle">
            <h2>Messages</h2>
          </div>
          
        </div>

        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search conversations..." 
            className="search-input"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        <div className="conversations-list">
          {filteredConversations.map(conversation => (
            <div 
              key={conversation.id} 
              className={`conversation-item ${conversation.active ? 'active' : ''} ${conversation.unread ? 'unread' : ''} ${conversation.isNew ? 'new-conversation' : ''}`}
              onClick={() => handleConversationClick(conversation)}
            >
              <div className="conversation-avatar">
                {conversation.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="conversation-content">
                <div className="conversation-header">
                  <h3 className="conversation-name">{conversation.name}</h3>
                  {conversation.unread && <span className="unread-dot"></span>}
                </div>
                <p className="conversation-topic">{conversation.topic}</p>
                <p className="conversation-last-message">{conversation.lastMessage}</p>
              </div>
            </div>
          ))}
          
          {/* Show message when no conversations match search */}
          {filteredConversations.length === 0 && searchTerm && (
            <div className="no-results">
              <p>No conversations found for "{searchTerm}"</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main">
        <div className="chat-header">
          <div className="chat-user-info">
            <h2>{currentChat.name}</h2>
            <span className="user-status">{currentChat.status} •</span>
          </div>
        </div>

        <div className="messages-container">
          {currentChat.messages.map(message => (
            <div 
              key={message.id} 
              className={`message ${message.isMe ? 'message-sent' : 'message-received'}`}
            >
              <div className="message-bubble">
                <p className="message-text">{message.text}</p>
                <span className="message-time">{message.time}</span>
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="message message-received">
              <div className="typing-indicator">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          )}
        </div>

        <div className="message-input-container">
          <input 
            type="text" 
            placeholder="Type your message..." 
            className="message-input"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyPress={handleSendMessage}
          />
        </div>
      </div>
    </div>
  );
};

export default Chat;






/* <div className="chat-logo">
  <svg width="136" height="40" viewBox="0 0 136 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="path-1-inside-1_292_5793" fill="white">
      <path d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z"/>
    </mask>
    <path d="M0 20C0 8.95431 8.95431 0 20 0C31.0457 0 40 8.95431 40 20C40 31.0457 31.0457 40 20 40C8.95431 40 0 31.0457 0 20Z" fill="#FAFAFA"/>
    <path d="M20 40V38.4C9.83796 38.4 1.6 30.162 1.6 20H0H-1.6C-1.6 31.9293 8.07065 41.6 20 41.6V40ZM40 20H38.4C38.4 30.162 30.162 38.4 20 38.4V40V41.6C31.9293 41.6 41.6 31.9293 41.6 20H40ZM20 0V1.6C30.162 1.6 38.4 9.83796 38.4 20H40H41.6C41.6 8.07065 31.9293 -1.6 20 -1.6V0ZM20 0V-1.6C8.07065 -1.6 -1.6 8.07065 -1.6 20H0H1.6C1.6 9.83796 9.83796 1.6 20 1.6V0Z" fill="#E8E5DB" mask="url(#path-1-inside-1_292_5793)"/>
    <g clipPath="url(#clip0_292_5793)">
      <path d="M21.221 23.0455C21.3587 23.1087 21.5138 23.1232 21.6608 23.0865C21.8078 23.0497 21.9379 22.964 22.0297 22.8435L22.2663 22.5335C22.3905 22.3679 22.5516 22.2335 22.7367 22.1409C22.9219 22.0484 23.126 22.0002 23.333 22.0002H25.333C25.6866 22.0002 26.0258 22.1406 26.2758 22.3907C26.5259 22.6407 26.6663 22.9799 26.6663 23.3335V25.3335C26.6663 25.6871 26.5259 26.0263 26.2758 26.2763C26.0258 26.5264 25.6866 26.6668 25.333 26.6668C22.1504 26.6668 19.0982 25.4025 16.8477 23.1521C14.5973 20.9017 13.333 17.8494 13.333 14.6668C13.333 14.3132 13.4735 13.9741 13.7235 13.724C13.9736 13.474 14.3127 13.3335 14.6663 13.3335H16.6663C17.02 13.3335 17.3591 13.474 17.6091 13.724C17.8592 13.9741 17.9997 14.3132 17.9997 14.6668V16.6668C17.9997 16.8738 17.9515 17.078 17.8589 17.2631C17.7663 17.4483 17.6319 17.6093 17.4663 17.7335L17.1543 17.9675C17.032 18.0609 16.9457 18.1939 16.9102 18.3437C16.8747 18.4936 16.8922 18.6511 16.9597 18.7895C17.8708 20.6401 19.3693 22.1367 21.221 23.0455Z" stroke="#2F5649" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <mask id="path-4-inside-2_292_5793" fill="white">
      <path d="M48 20C48 8.95431 56.9543 0 68 0C79.0457 0 88 8.95431 88 20C88 31.0457 79.0457 40 68 40C56.9543 40 48 31.0457 48 20Z"/>
    </mask>
    <path d="M48 20C48 8.95431 56.9543 0 68 0C79.0457 0 88 8.95431 88 20C88 31.0457 79.0457 40 68 40C56.9543 40 48 31.0457 48 20Z" fill="#FAFAFA"/>
    <path d="M68 40V38.4C57.838 38.4 49.6 30.162 49.6 20H48H46.4C46.4 31.9293 56.0707 41.6 68 41.6V40ZM88 20H86.4C86.4 30.162 78.162 38.4 68 38.4V40V41.6C79.9293 41.6 89.6 31.9293 89.6 20H88ZM68 0V1.6C78.162 1.6 86.4 9.83796 86.4 20H88H89.6C89.6 8.07065 79.9293 -1.6 68 -1.6V0ZM68 0V-1.6C56.0707 -1.6 46.4 8.07065 46.4 20H48H49.6C49.6 9.83796 57.838 1.6 68 1.6V0Z" fill="#E8E5DB" mask="url(#path-4-inside-2_292_5793)"/>
    <g clipPath="url(#clip1_292_5793)">
      <path d="M70.667 20.6665L74.149 22.9879C74.1992 23.0213 74.2575 23.0404 74.3177 23.0433C74.378 23.0462 74.4378 23.0327 74.491 23.0042C74.5441 22.9758 74.5886 22.9334 74.6196 22.8817C74.6506 22.83 74.667 22.7708 74.667 22.7105V17.2465C74.667 17.1879 74.6516 17.1302 74.6222 17.0795C74.5928 17.0287 74.5506 16.9866 74.4997 16.9574C74.4488 16.9282 74.3912 16.9129 74.3325 16.9131C74.2739 16.9133 74.2163 16.929 74.1657 16.9585L70.667 18.9999" stroke="#2F5649" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M69.333 16H62.6663C61.93 16 61.333 16.597 61.333 17.3333V22.6667C61.333 23.403 61.93 24 62.6663 24H69.333C70.0694 24 70.6663 23.403 70.6663 22.6667V17.3333C70.6663 16.597 70.0694 16 69.333 16Z" stroke="#2F5649" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <mask id="path-8-inside-3_292_5793" fill="white">
      <path d="M96 20C96 8.95431 104.954 0 116 0C127.046 0 136 8.95431 136 20C136 31.0457 127.046 40 116 40C104.954 40 96 31.0457 96 20Z"/>
    </mask>
    <path d="M96 20C96 8.95431 104.954 0 116 0C127.046 0 136 8.95431 136 20C136 31.0457 127.046 40 116 40C104.954 40 96 31.0457 96 20Z" fill="#FAFAFA"/>
    <path d="M116 40V38.4C105.838 38.4 97.6 30.162 97.6 20H96H94.4C94.4 31.9293 104.071 41.6 116 41.6V40ZM136 20H134.4C134.4 30.162 126.162 38.4 116 38.4V40V41.6C127.929 41.6 137.6 31.9293 137.6 20H136ZM116 0V1.6C126.162 1.6 134.4 9.83796 134.4 20H136H137.6C137.6 8.07065 127.929 -1.6 116 -1.6V0ZM116 0V-1.6C104.071 -1.6 94.4 8.07065 94.4 20H96H97.6C97.6 9.83796 105.838 1.6 116 1.6V0Z" fill="#E8E5DB" mask="url(#path-8-inside-3_292_5793)"/>
    <path d="M116 20.6668C116.368 20.6668 116.666 20.3684 116.666 20.0002C116.666 19.632 116.368 19.3335 116 19.3335C115.631 19.3335 115.333 19.632 115.333 20.0002C115.333 20.3684 115.631 20.6668 116 20.6668Z" stroke="#2F5649" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M116 15.9998C116.368 15.9998 116.666 15.7014 116.666 15.3332C116.666 14.965 116.368 14.6665 116 14.6665C115.631 14.6665 115.333 14.965 115.333 15.3332C115.333 15.7014 115.631 15.9998 116 15.9998Z" stroke="#2F5649" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M116 25.3333C116.368 25.3333 116.666 25.0349 116.666 24.6667C116.666 24.2985 116.368 24 116 24C115.631 24 115.333 24.2985 115.333 24.6667C115.333 25.0349 115.631 25.3333 116 25.3333Z" stroke="#2F5649" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
    <defs>
      <clipPath id="clip0_292_5793">
        <rect width="16" height="16" fill="white" transform="translate(12 12)"/>
      </clipPath>
      <clipPath id="clip1_292_5793">
        <rect width="16" height="16" fill="white" transform="translate(60 12)"/>
      </clipPath>
    </defs>
  </svg>
</div> */