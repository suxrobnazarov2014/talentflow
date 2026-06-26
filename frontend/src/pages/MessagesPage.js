import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, Zap, Video, Phone, MoreVertical, Globe, Paperclip, Mic } from 'lucide-react';
import { messagesAPI, aiAPI } from '../services/api';
import { Avatar, Spinner, EmptyState } from '../components/UI';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

export default function MessagesPage() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const [suggestedReplies, setSuggestedReplies] = useState([]);
  const [translating, setTranslating] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesAPI.conversations().then(r => {
      setConversations(r.data);
      const convId = searchParams.get('conv');
      if (convId) {
        const found = r.data.find(c => c.id === convId);
        if (found) setActiveConv(found);
      } else if (r.data.length > 0) {
        setActiveConv(r.data[0]);
      }
    }).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeConv) return;
    messagesAPI.messages(activeConv.id).then(r => {
      setMessages(r.data);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
      // Get AI suggestions from last message
      const lastMsg = r.data.slice(-1)[0];
      if (lastMsg && lastMsg.senderId !== user?.id) {
        aiAPI.suggestReplies({ message: lastMsg.content }).then(sr => setSuggestedReplies(sr.data.replies || [])).catch(() => {});
      }
    });
  }, [activeConv]);

  const sendMessage = async () => {
    if (!input.trim() || !activeConv) return;
    setSending(true);
    try {
      const { data: msg } = await messagesAPI.send(activeConv.id, { content: input });
      setMessages(m => [...m, msg]);
      setInput('');
      setSuggestedReplies([]);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch { toast.error('Failed to send'); }
    finally { setSending(false); }
  };

  const handleTranslate = async (msgId, content) => {
    setTranslating(true);
    try {
      const { data } = await aiAPI.translate({ text: content, targetLanguage: 'English' });
      setMessages(m => m.map(msg => msg.id === msgId ? { ...msg, translation: data.translation } : msg));
    } catch { toast.error('Translation failed'); }
    finally { setTranslating(false); }
  };

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      {/* Conversation list */}
      <div style={{ width: 300, borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', background: 'var(--bg-card)' }}>
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid var(--border)' }}>
          <h2 style={{ fontSize: 16, fontWeight: 700 }}>Messages</h2>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {loading ? (
            <div style={{ padding: 24, textAlign: 'center' }}><Spinner /></div>
          ) : conversations.length === 0 ? (
            <EmptyState icon="💬" title="No conversations" message="Start by messaging a professional" />
          ) : (
            conversations.map(conv => (
              <div key={conv.id} onClick={() => setActiveConv(conv)}
                style={{
                  padding: '14px 16px', cursor: 'pointer', borderBottom: '1px solid var(--border-light)',
                  background: activeConv?.id === conv.id ? 'var(--primary-light)' : 'transparent',
                  transition: 'background 0.15s'
                }}>
                <div className="flex gap-3 items-center">
                  <div style={{ position: 'relative' }}>
                    <Avatar name={conv.other?.name} initials={conv.other?.avatarInitials} color={conv.other?.avatarColor} size="sm" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="flex justify-between items-center">
                      <p style={{ fontWeight: conv.unreadCount > 0 ? 700 : 500, fontSize: 13, truncate: true }}>{conv.other?.name || 'User'}</p>
                      {conv.unreadCount > 0 && (
                        <span style={{ background: 'var(--primary)', color: 'white', fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 99 }}>{conv.unreadCount}</span>
                      )}
                    </div>
                    <p className="truncate" style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      {conv.lastMessage?.content || 'Start conversation'}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Chat area */}
      {activeConv ? (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Chat header */}
          <div style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--bg-card)' }}>
            <div className="flex items-center gap-3">
              <Avatar name={activeConv.other?.name} initials={activeConv.other?.avatarInitials} color={activeConv.other?.avatarColor} size="sm" />
              <div>
                <p style={{ fontWeight: 600, fontSize: 14 }}>{activeConv.other?.name}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{activeConv.other?.role}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="btn btn-secondary btn-icon" title="Video Call"><Video size={16} /></button>
              <button className="btn btn-secondary btn-icon" title="Voice Call"><Phone size={16} /></button>
              <button className="btn btn-ghost btn-icon"><MoreVertical size={16} /></button>
            </div>
          </div>

          {/* AI Translation notice */}
          <div style={{ background: 'var(--primary-light)', padding: '8px 20px', fontSize: 12, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Globe size={12} />
            <span>AI translation available — hover over any message to translate</span>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {messages.map(msg => {
              const isMe = msg.senderId === user?.id;
              return (
                <div key={msg.id} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start', gap: 8 }}>
                  {!isMe && <Avatar name={activeConv.other?.name} initials={activeConv.other?.avatarInitials} color={activeConv.other?.avatarColor} size="sm" />}
                  <div style={{ maxWidth: '65%' }}>
                    <div style={{
                      padding: '10px 14px', borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                      background: isMe ? 'var(--primary)' : 'var(--bg-secondary)',
                      color: isMe ? 'white' : 'var(--text-primary)', fontSize: 14, lineHeight: 1.5
                    }}>
                      {msg.content}
                    </div>
                    {msg.translation && (
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontStyle: 'italic', marginTop: 4, padding: '4px 8px', background: 'var(--primary-light)', borderRadius: 6 }}>
                        🌐 {msg.translation}
                      </div>
                    )}
                    <div className="flex gap-2 mt-1">
                      <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {!isMe && (
                        <button onClick={() => handleTranslate(msg.id, msg.content)} style={{ fontSize: 10, color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                          {translating ? '...' : '🌐 Translate'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* AI Suggested Replies */}
          {suggestedReplies.length > 0 && (
            <div style={{ padding: '8px 16px', display: 'flex', gap: 8, flexWrap: 'wrap', borderTop: '1px solid var(--border)' }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', alignSelf: 'center', flexShrink: 0 }}><Zap size={10} style={{ display: 'inline' }} /> AI:</span>
              {suggestedReplies.map((r, i) => (
                <button key={i} onClick={() => { setInput(r); setSuggestedReplies([]); }}
                  style={{ fontSize: 12, padding: '5px 12px', background: 'var(--primary-light)', border: '1px solid rgba(37,99,235,0.2)', borderRadius: 99, color: 'var(--primary)', cursor: 'pointer', fontFamily: 'inherit' }}>
                  {r}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 10, alignItems: 'flex-end', background: 'var(--bg-card)' }}>
            <button className="btn btn-ghost btn-icon" title="Attach file"><Paperclip size={16} /></button>
            <button className="btn btn-ghost btn-icon" title="Voice message"><Mic size={16} /></button>
            <input className="input" style={{ flex: 1 }} placeholder="Type a message..." value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }} />
            <button className="btn btn-primary btn-icon" onClick={sendMessage} disabled={sending || !input.trim()}>
              {sending ? <Spinner size={14} /> : <Send size={16} />}
            </button>
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <EmptyState icon="💬" title="Select a conversation" message="Choose a conversation from the left to start chatting" />
        </div>
      )}
    </div>
  );
}
