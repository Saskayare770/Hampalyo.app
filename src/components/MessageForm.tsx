import React, { useState } from 'react';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { Relationship, RELATIONSHIP_LABELS, RELATIONSHIP_EMOJIS } from '../types';
import { Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MessageFormProps {
  onSuccess: () => void;
}

export default function MessageForm({ onSuccess }: MessageFormProps) {
  const [name, setName] = useState('');
  const [relationship, setRelationship] = useState<Relationship | null>(null);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const relationships: Relationship[] = ['Waalid', 'Walal', 'Saaxib', 'Xiriir', 'Macallin', 'Jaar'];

  const triggerConfetti = () => {
    // Beautiful elegant wedding celebration confetti explosion
    const duration = 2.5 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#800020', '#D4AF37', '#FAF9F6']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#800020', '#D4AF37', '#FAF9F6']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setError(null);

    // Form Validation
    if (!name.trim()) {
      setError('Fadlan qor magacaaga (Please enter your name).');
      return;
    }
    if (name.length > 50) {
      setError('Magacu waa inuu ka yaryahay 50 xaraf (Name must be under 50 characters).');
      return;
    }
    if (!relationship) {
      setError('Fadlan dooro xiriirka aad la leedahay lammaanaha (Please pick your relationship).');
      return;
    }
    if (!content.trim()) {
      setError('Fadlan qor fariintaada (Please write your message).');
      return;
    }
    if (content.length > 500) {
      setError('Fariintu waa iney ka yartahay 500 xaraf (Message must be under 500 characters).');
      return;
    }

    setIsSubmitting(true);

    try {
      // Build document fields
      const messageId = `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const payload = {
        id: messageId,
        name: name.trim(),
        relationship,
        content: content.trim(),
        createdAt: serverTimestamp(),
      };

      // Add to Firestore
      const path = 'messages';
      await setDoc(doc(db, path, messageId), payload);

      // Trigger Celebration
      triggerConfetti();

      // Reset Form State
      setName('');
      setRelationship(null);
      setContent('');
      onSuccess();
    } catch (err) {
      console.error('Failed to post message:', err);
      setError('Wuu fashilmay gudbinta fariinta. Fadlan mar kale isku day. (Failed to send message. Please try again).');
      try {
        handleFirestoreError(err, OperationType.CREATE, 'messages');
      } catch (mappedError) {
        // Log details if required but keep interface clean
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="guestbook-form-card" className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_12px_40px_rgba(128,0,32,0.04)] border border-[#D4AF37]/20 relative overflow-hidden backdrop-blur-sm">
      {/* Decorative top border representing luxury gold lace */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#800020] via-[#D4AF37] to-[#800020]" />
      
      <div className="flex items-center gap-2 mb-6">
        <Heart className="w-5 h-5 text-[#800020] fill-[#800020]/20 animate-pulse" />
        <h2 className="font-serif text-2xl font-bold text-[#800020] tracking-tight">
          Reeb Fariin Hambalyo ah
        </h2>
      </div>
      
      <p className="text-xs text-slate-500 font-sans mb-6 leading-relaxed">
        U reeb lamaanaha fariin qaali ah oo xusuus u noqota maalintooda farxadda. Ma jiro wax login ah oo loo baahan yahay.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Input */}
        <div className="space-y-1">
          <label htmlFor="guest-name" className="block text-xs font-semibold text-slate-700 tracking-wider uppercase">
            Magacaaga / Your Name
          </label>
          <div className="relative">
            <input
              id="guest-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tusaale: Maxamed Cali"
              maxLength={50}
              disabled={isSubmitting}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition text-sm font-sans placeholder:text-slate-300"
            />
            <span className="absolute right-3 bottom-3 text-[10px] text-slate-300">
              {name.length}/50
            </span>
          </div>
        </div>

        {/* Relationship Badge Picker */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-700 tracking-wider uppercase">
            Xiriirka Lamaanaha / Relationship
          </label>
          <div className="grid grid-cols-3 gap-2">
            {relationships.map((rel) => {
              const isSelected = relationship === rel;
              return (
                <button
                  key={rel}
                  id={`rel-btn-${rel}`}
                  type="button"
                  onClick={() => setRelationship(rel)}
                  disabled={isSubmitting}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all duration-300 ${
                    isSelected
                      ? 'border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_4px_12px_rgba(212,175,55,0.25)] scale-105'
                      : 'border-slate-100 bg-slate-50/50 hover:bg-[#FAF9F6] hover:border-[#D4AF37]/40'
                  }`}
                >
                  <span className="text-lg mb-1">{RELATIONSHIP_EMOJIS[rel]}</span>
                  <span className="text-[11px] font-semibold text-[#800020]">{rel}</span>
                  <span className="text-[9px] text-slate-400 mt-0.5 font-light truncate max-w-full">
                    {RELATIONSHIP_LABELS[rel].split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Message Content */}
        <div className="space-y-1">
          <label htmlFor="guest-message" className="block text-xs font-semibold text-slate-700 tracking-wider uppercase">
            Fariintaada / Message
          </label>
          <div className="relative">
            <textarea
              id="guest-message"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="U reeb hambalyo, duco iyo dardaaran macaan..."
              maxLength={500}
              rows={4}
              disabled={isSubmitting}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition text-sm font-sans placeholder:text-slate-300 resize-none"
            />
            <span className="absolute right-3 bottom-3 text-[10px] text-slate-300">
              {content.length}/500
            </span>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-xs text-red-600 font-medium">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          id="submit-message-btn"
          type="submit"
          disabled={isSubmitting}
          className="w-full flex items-center justify-center gap-2 bg-[#800020] hover:bg-[#991b1b] text-white py-3.5 px-6 rounded-xl font-medium tracking-wide text-sm shadow-[0_6px_20px_rgba(128,0,32,0.15)] hover:shadow-[0_8px_24px_rgba(128,0,32,0.25)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none group cursor-pointer"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Gudbinayaa...
            </span>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-300" />
              <span>Gudbi Fariinta (Send Message)</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
