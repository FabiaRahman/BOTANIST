
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

function AIBotanist() {
  const { t, i18n } = useTranslation();
  const isBangla = i18n.language.startsWith('bn');

  const [messages, setMessages] = useState([
    {
      role: 'bot',
      key: 'welcome'
    }
  ]);

  const [input, setInput] = useState('');

  const suggestions = [
    'suggestion1',
    'suggestion2',
    'suggestion3',
    'suggestion4'
  ];

  const getReply = (question) => {
    const q = question.toLowerCase();

    if (
      q.includes('হলুদ') ||
      q.includes('yellow')
    ) {
      return t('aiBotanist.yellowReply');
    }

    if (
      q.includes('টমেটো') ||
      q.includes('tomato')
    ) {
      return t('aiBotanist.tomatoReply');
    }

    if (
      q.includes('দাগ') ||
      q.includes('বাদামি') ||
      q.includes('brown') ||
      q.includes('spot')
    ) {
      return t('aiBotanist.brownReply');
    }

    if (
      q.includes('শীত') ||
      q.includes('winter')
    ) {
      return t('aiBotanist.winterReply');
    }

    return t('aiBotanist.defaultReply');
  };

  const sendMessage = (text = input) => {
    const question = text.trim();

    if (!question) return;

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: question },
      { role: 'bot', text: getReply(question) }
    ]);

    setInput('');
  };

  return (
    <main className="ai-botanist-page">
      <section className="ai-botanist-container">

        <div className="ai-botanist-heading">
          <p className="eyebrow">
            {t('aiBotanist.eyebrow')}
          </p>

          <h1>{t('aiBotanist.title')}</h1>

          <p className="page-tagline">{t('aiBotanist.description')}</p>
        </div>

        <div className="chat-panel">

          <div className="chat-header">
            <div className="bot-avatar">
              AI
            </div>

            <div className="chat-header-info">
              <h3>{t('aiBotanist.botName')}</h3>
              <span>
                {isBangla
                  ? 'উদ্ভিদ পরিচর্যা সহকারী'
                  : 'Plant Care Assistant'}
              </span>
            </div>

            <span className="chat-status">
              {isBangla ? 'সক্রিয়' : 'Online'}
            </span>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`chat-message ${message.role}`}
              >
                <div className="message-bubble">
                  {message.key
                    ? t(`aiBotanist.${message.key}`)
                    : message.text}
                </div>
              </div>
            ))}
          </div>

          <div className="chat-suggestions">
            <p>{t('aiBotanist.suggestionsTitle')}</p>

            <div className="suggestion-list">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() =>
                    sendMessage(t(`aiBotanist.${suggestion}`))
                  }
                >
                  {t(`aiBotanist.${suggestion}`)}
                </button>
              ))}
            </div>
          </div>

          <form
            className="chat-input-area"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <input
              type="text"
              placeholder={t('aiBotanist.inputPlaceholder')}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button type="submit" disabled={!input.trim()}>
              {t('aiBotanist.send')}
            </button>
          </form>

        </div>

        <p className="ai-disclaimer">
          {isBangla
            ? 'এই পরামর্শগুলো সাধারণ উদ্ভিদ পরিচর্যার জন্য। গুরুতর রোগের ক্ষেত্রে চিকিৎসার আগে বিশেষজ্ঞের পরামর্শ নিন।'
            : 'These suggestions are for general plant-care guidance. Consult an expert before treating serious plant diseases.'}
        </p>

      </section>
    </main>
  );
}

export default AIBotanist;
