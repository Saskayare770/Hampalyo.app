import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { Message, RELATIONSHIP_LABELS, RELATIONSHIP_EMOJIS, Relationship } from '../types';
import { Calendar, Quote, Star, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DUMMY_MESSAGES: Message[] = [
  {
    id: 'dummy-1',
    name: 'Hooyo Amina & Aabe Cali',
    relationship: 'Waalid',
    content: 'Guurkiinna barako ha u noqdo mid waara oo barwaaqo iyo ubad khayr qaba dhalay. Aad ayaan idiin jecelnahay, labadeena indhoodow! Ducadeena mar walba waa idinla jirtaa.',
    createdAt: { toDate: () => new Date('2026-07-06T08:00:00Z') },
  },
  {
    id: 'dummy-2',
    name: 'Walaashaa Hodan Abdi',
    relationship: 'Walal',
    content: 'Waxaan idiin rajeynayaa farxad aan dhamaad lahayn! Maanta waa maalintii ugu farxadda badneyd noloshayda. Hambalyo walaalkay iyo dumaashidayda qaaliga ah! ❤️✨',
    createdAt: { toDate: () => new Date('2026-07-06T09:15:00Z') },
  },
  {
    id: 'dummy-3',
    name: 'Saaxiibkaa Eng Abdirahman',
    relationship: 'Saaxib',
    content: 'Guurkiina waa guur khayr leh! Aad baan ugu faraxsanahay in aan garabkiina joogo maanta. Waxaan idiin rajeynayaa barwaaqo, is-faham, iyo nolol barwaaqo ah. Kulaali!',
    createdAt: { toDate: () => new Date('2026-07-06T10:30:00Z') },
  },
  {
    id: 'dummy-4',
    name: 'Macallin Yusuf Farah',
    relationship: 'Macallin',
    content: 'Farxad weyn ayay ii tahay in aan arko mid ka mid ah ardaydeydii ugu wanaagsanaa oo galaya marxalad cusub oo nolosha ah. Hambalyo arooskiina, guurkiina ha noqdo kii lagu nastee!',
    createdAt: { toDate: () => new Date('2026-07-06T11:00:00Z') },
  },
];

export default function MessageWall() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<Relationship | 'All'>('All');

  useEffect(() => {
    const messagesCollection = collection(db, 'messages');
    const q = query(messagesCollection, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const fetched: Message[] = [];
        snapshot.forEach((doc) => {
          fetched.push({
            id: doc.id,
            ...(doc.data() as Omit<Message, 'id'>),
          });
        });
        setMessages(fetched);
        setIsLoading(false);
      },
      (error) => {
        console.error('Snapshot error:', error);
        setIsLoading(false);
        try {
          handleFirestoreError(error, OperationType.LIST, 'messages');
        } catch (mappedError) {
          // Handled silenty or logged
        }
      }
    );

    return () => unsubscribe();
  }, []);

  const displayedMessages = messages.length > 0 ? messages : DUMMY_MESSAGES;

  const filteredMessages = filter === 'All'
    ? displayedMessages
    : displayedMessages.filter((m) => m.relationship === filter);

  const formatDate = (createdAt: any) => {
    if (!createdAt) return 'Hadda';
    try {
      const date = typeof createdAt.toDate === 'function' ? createdAt.toDate() : new Date(createdAt);
      return date.toLocaleTimeString('so-SO', { hour: '2-digit', minute: '2-digit' }) + ' - ' + date.toLocaleDateString('so-SO', { month: 'short', day: 'numeric' });
    } catch (e) {
      return 'Hadda';
    }
  };

  const getRelationshipStyles = (rel: Relationship) => {
    const styles: Record<Relationship, string> = {
      Waalid: 'bg-[#800020]/5 text-[#800020] border-[#800020]/30 shadow-[0_2px_8px_rgba(128,0,32,0.05)]',
      Walal: 'bg-pink-50 text-pink-700 border-pink-200 shadow-[0_2px_8px_rgba(219,39,119,0.05)]',
      Saaxib: 'bg-[#D4AF37]/5 text-[#b48d20] border-[#D4AF37]/40 shadow-[0_2px_8px_rgba(212,175,55,0.05)]',
      Xiriir: 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-[0_2px_8px_rgba(16,185,129,0.05)]',
      Macallin: 'bg-blue-50 text-blue-700 border-blue-200 shadow-[0_2px_8px_rgba(59,130,246,0.05)]',
      Jaar: 'bg-purple-50 text-purple-700 border-purple-200 shadow-[0_2px_8px_rgba(147,51,234,0.05)]',
    };
    return styles[rel] || styles.Saaxib;
  };

  const relationshipFilters: (Relationship | 'All')[] = ['All', 'Waalid', 'Walal', 'Saaxib', 'Xiriir', 'Macallin', 'Jaar'];

  return (
    <div className="space-y-6">
      {/* Category Filter Chips */}
      <div className="bg-white/80 backdrop-blur-sm p-3 rounded-2xl border border-[#D4AF37]/10 flex flex-wrap items-center gap-1.5 md:gap-2 shadow-sm">
        <span className="text-[10px] font-bold text-[#800020] tracking-wider uppercase pl-2 pr-1">
          Shaandhee / Filter:
        </span>
        <div className="flex flex-wrap gap-1 md:gap-1.5">
          {relationshipFilters.map((r) => (
            <button
              key={r}
              onClick={() => setFilter(r)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all duration-300 ${
                filter === r
                  ? 'bg-[#800020] text-white shadow-sm scale-105 border border-transparent'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/50'
              }`}
            >
              {r === 'All' ? 'Dhammaan (All)' : `${RELATIONSHIP_EMOJIS[r]} ${r}`}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#800020]"></div>
          <p className="text-sm text-slate-500 font-sans">Soo raryaa fariimaha qaaliga ah...</p>
        </div>
      ) : (
        <div className="relative">
          {/* Realtime Badge Indicator if database is active */}
          {messages.length > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium mb-3 pl-1 bg-emerald-50/50 py-1.5 px-3 rounded-full w-max border border-emerald-100 animate-pulse">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Galka waa furan yahay - Realtime Live Sync
            </div>
          )}

          <motion.div 
            layout 
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredMessages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: Math.min(index * 0.05, 0.4) }}
                  className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] border border-slate-100/80 hover:shadow-[0_12px_35px_rgba(128,0,32,0.06)] hover:border-[#D4AF37]/30 transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-0.5"
                >
                  {/* Elegant stationery background watermarks/decorations */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-[#D4AF37]/20 pointer-events-none">
                    <Quote className="w-8 h-8 rotate-180" />
                  </div>

                  <div className="space-y-4">
                    {/* Header with name and wax-seal badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="font-serif text-lg font-bold text-slate-800 tracking-tight leading-snug">
                          {msg.name}
                        </h3>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-sans">
                          <Calendar className="w-3.5 h-3.5 text-slate-300" />
                          <span>{formatDate(msg.createdAt)}</span>
                        </div>
                      </div>

                      {/* Wax Seal Badge style */}
                      <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${getRelationshipStyles(msg.relationship)}`}>
                        <span className="text-xs leading-none">{RELATIONSHIP_EMOJIS[msg.relationship]}</span>
                        <span>{msg.relationship}</span>
                      </span>
                    </div>

                    {/* Message body with exquisite serif style text for elegant reading */}
                    <div className="relative pl-4 border-l border-[#D4AF37]/30">
                      <p className="font-serif italic text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                        "{msg.content}"
                      </p>
                    </div>
                  </div>

                  {/* Aesthetic card footer representing premium physical stationery stamp */}
                  <div className="mt-5 pt-3 border-t border-slate-50 flex items-center justify-between text-[9px] text-slate-300 font-sans">
                    <span>Arooska Qaaliga ah</span>
                    <div className="flex gap-1 items-center">
                      <Star className="w-2.5 h-2.5 fill-[#D4AF37] text-[#D4AF37]" />
                      <span className="tracking-widest">HAMBALYO</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredMessages.length === 0 && (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center space-y-3">
              <Sparkles className="w-8 h-8 text-[#D4AF37]" />
              <p className="text-sm font-medium text-slate-500">Ma jiraan fariimo laga helay qaybtaan.</p>
              <p className="text-xs text-slate-400">Noqo qofkii ugu horeeyay ee fariin ku reeba qaybtan!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
