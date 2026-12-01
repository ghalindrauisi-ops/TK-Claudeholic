import express from 'express';
import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import { WebSocketServer } from 'ws';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const publicDir = path.join(__dirname, 'public');
const gsapDir = path.join(__dirname, 'node_modules', 'gsap', 'dist');
const lenisDir = path.join(__dirname, 'node_modules', 'lenis', 'dist');
const dataDir = path.join(__dirname, 'data');
const storeFile = path.join(dataDir, 'sinfo-store.json');

const DAY_MS = 86400000;
const HOUR_MS = 3600000;

function createSeedStore() {
  const now = Date.now();
  return {
    opportunities: [
      {
        id: 'opp-1',
        title: 'GEMASTIK XVIII — Divisi Pengembangan Perangkat Lunak & UX',
        category: 'Lomba & Kompetisi',
        organizer: 'Kemendikbudristek & Puspresnas',
        format: 'Hybrid • Gratis',
        deadline: now + 4 * DAY_MS + 11 * HOUR_MS,
        benefits: [
          'Sertifikat Nasional & Rekomendasi Talenta Nasional',
          'Total Uang Pembinaan Rp 45.000.000',
          'Fast-track magang mitra teknologi BUMN'
        ],
        roomOpeners: [
          { name: 'Nadia Putri', univ: 'Universitas Indonesia', role: 'UI/UX Designer', initials: 'NP', color: '#4f46e5', email: 'nadia.putri@ui.ac.id' },
          { name: 'Dimas Arya', univ: 'ITB', role: 'Fullstack Dev', initials: 'DA', color: '#9333ea', email: 'dimas.arya@itb.ac.id' },
          { name: 'Salsa Aulia', univ: 'UGM', role: 'Product Researcher', initials: 'SA', color: '#db2777', email: 'salsa.aulia@ugm.ac.id' },
          { name: 'Rizky Fadillah', univ: 'ITS', role: 'Backend Engineer', initials: 'RF', color: '#0284c7', email: 'rizky.f@its.ac.id' },
          { name: 'Clara Wijaya', univ: 'Binus University', role: 'Pitching & Deck', initials: 'CW', color: '#059669', email: 'clara.w@binus.ac.id' }
        ]
      },
      {
        id: 'opp-2',
        title: 'National Business Case Competition: Sustainable Green Economy',
        category: 'Lomba & Kompetisi',
        organizer: 'FEB Universitas Indonesia',
        format: 'Offline Depok • Rp 150.000/tim',
        deadline: now + 6 * DAY_MS + 5 * HOUR_MS,
        benefits: [
          'Mentoring eksklusif konsultan McKinsey & BCG',
          'Hadiah Utama Rp 25.000.000 + Trofi',
          'Networking Dinner bersama C-Level'
        ],
        roomOpeners: [
          { name: 'Farhan Hakim', univ: 'Universitas Indonesia', role: 'Financial Modeler', initials: 'FH', color: '#4f46e5', email: 'farhan.hakim@ui.ac.id' },
          { name: 'Alya Kartika', univ: 'Unair', role: 'Market Strategy', initials: 'AK', color: '#db2777', email: 'alya.k@unair.ac.id' },
          { name: 'Kevin Tan', univ: 'UGM', role: 'Slide & Storytelling', initials: 'KT', color: '#9333ea', email: 'kevin.tan@ugm.ac.id' },
          { name: 'Mira Lestari', univ: 'Undip', role: 'ESG Analyst', initials: 'ML', color: '#0d9488', email: 'mira.l@undip.ac.id' }
        ]
      },
      {
        id: 'opp-3',
        title: 'Intensive Workshop: Applied AI & LLM Product Engineering',
        category: 'Workshop & Seminar',
        organizer: 'Google Developer Student Clubs Indonesia',
        format: 'Online Live • Gratis',
        deadline: now + 2 * DAY_MS + 14 * HOUR_MS,
        benefits: [
          'E-Sertifikat Resmi & Kredit Cloud $50',
          'Hands-on membangun aplikasi RAG & Agent',
          'Portfolio Project Review langsung oleh GDE'
        ],
        roomOpeners: [
          { name: 'Bima Sakti', univ: 'ITB', role: 'ML Enthusiast', initials: 'BS', color: '#7c3aed', email: 'bima.sakti@itb.ac.id' },
          { name: 'Putri Maharani', univ: 'Universitas Brawijaya', role: 'Frontend Dev', initials: 'PM', color: '#db2777', email: 'putri.m@ub.ac.id' }
        ]
      },
      {
        id: 'opp-4',
        title: 'Seminar Nasional Karier & Beasiswa LPDP Lintas Disiplin',
        category: 'Workshop & Seminar',
        organizer: 'BEM Universitas Gadjah Mada',
        format: 'Hybrid Yogyakarta • Gratis',
        deadline: now + 5 * DAY_MS + 9 * HOUR_MS,
        benefits: [
          'Bedah Esai & Simulasi Wawancara Beasiswa',
          'Sertifikat SKP & Modul Panduan Studi',
          'Sesi Tanya Jawab Awardee Top 20 Dunia'
        ],
        roomOpeners: [
          { name: 'Zahra Nabila', univ: 'UGM', role: 'Peserta Study Group', initials: 'ZN', color: '#4f46e5', email: 'zahra.n@ugm.ac.id' }
        ]
      },
      {
        id: 'opp-5',
        title: 'UI Innovation & Startup Career Expo 2026',
        category: 'Events',
        organizer: 'Direktorat Inovasi & Science Techno Park',
        format: 'Offline Balairung • Gratis',
        deadline: now + 8 * DAY_MS + 3 * HOUR_MS,
        benefits: [
          'Walk-in Interview 45+ Perusahaan Teknologi',
          'Demo Day Startup Mahasiswa & Booth Inkubator',
          'Free CV Review & LinkedIn Headshot Studio'
        ],
        roomOpeners: [
          { name: 'Gilang Ramadhan', univ: 'Universitas Indonesia', role: 'Co-Founder Hunt', initials: 'GR', color: '#0284c7', email: 'gilang.r@ui.ac.id' },
          { name: 'Tasya Kamila', univ: 'Telkom University', role: 'UI Designer', initials: 'TK', color: '#db2777', email: 'tasya.k@telkomuniversity.ac.id' },
          { name: 'Bagas Kara', univ: 'IPB University', role: 'AgriTech Builder', initials: 'BK', color: '#059669', email: 'bagas.k@ipb.ac.id' },
          { name: 'Dina Oktaviani', univ: 'UNPAD', role: 'Business Dev', initials: 'DO', color: '#9333ea', email: 'dina.o@unpad.ac.id' }
        ]
      },
      {
        id: 'opp-6',
        title: 'Indonesia Student Tech Summit & Hackathon Showcase',
        category: 'Events',
        organizer: 'Komunitas Mahasiswa Teknologi Nusantara',
        format: 'Offline Jakarta • Gratis',
        deadline: now + 10 * DAY_MS + 18 * HOUR_MS,
        benefits: [
          'Akses Seluruh Keynote Panel & Tech Talk',
          'Merchandise Eksklusif & E-Certificate',
          'Kolaborasi Lintas Kampus Se-Indonesia'
        ],
        roomOpeners: [
          { name: 'Arif Budiman', univ: 'ITS', role: 'Cloud Architect', initials: 'AB', color: '#4f46e5', email: 'arif.b@its.ac.id' },
          { name: 'Siti Rahma', univ: 'Universitas Indonesia', role: 'Data Analyst', initials: 'SR', color: '#db2777', email: 'siti.r@ui.ac.id' }
        ]
      }
    ],
    rooms: [
      {
        id: 'room-101',
        oppId: 'opp-1',
        oppTitle: 'GEMASTIK XVIII — Divisi Pengembangan Perangkat Lunak & UX',
        category: 'Lomba & Kompetisi',
        roomName: 'Tim Garuda UX & AI',
        leaderName: 'Nadia Putri',
        leaderUniv: 'Universitas Indonesia',
        leaderEmail: 'nadia.putri@ui.ac.id',
        neededRoles: ['Backend Engineer', 'Pitching & Deck'],
        slotsFilled: 2,
        slotsTotal: 3,
        note: 'Sudah ada UI/UX dan Frontend. Mencari 1 backend / pitch deck yang siap sprint 2 minggu!',
        bio: 'Sudah ada UI/UX dan Frontend. Mencari 1 backend / pitch deck yang siap sprint 2 minggu!',
        chatOpen: true,
        joinedEmails: [],
        joinRequests: [],
        invitedKeys: []
      },
      {
        id: 'room-102',
        oppId: 'opp-2',
        oppTitle: 'National Business Case Competition: Sustainable Green Economy',
        category: 'Lomba & Kompetisi',
        roomName: 'Astra Green Strategy',
        leaderName: 'Farhan Hakim',
        leaderUniv: 'Universitas Indonesia',
        leaderEmail: 'farhan.hakim@ui.ac.id',
        neededRoles: ['ESG Analyst', 'Slide Designer'],
        slotsFilled: 2,
        slotsTotal: 3,
        note: 'Fokus pada solusi transisi energi kampus & industri manufaktur.',
        bio: 'Fokus pada solusi transisi energi kampus & industri manufaktur.',
        chatOpen: false,
        joinedEmails: [],
        joinRequests: [],
        invitedKeys: []
      },
      {
        id: 'room-103',
        oppId: 'opp-3',
        oppTitle: 'Intensive Workshop: Applied AI & LLM Product Engineering',
        category: 'Workshop & Seminar',
        roomName: 'Study Buddy LLM Builder',
        leaderName: 'Bima Sakti',
        leaderUniv: 'ITB',
        leaderEmail: 'bima.sakti@itb.ac.id',
        neededRoles: ['Frontend Dev', 'Prompt Engineer'],
        slotsFilled: 1,
        slotsTotal: 4,
        note: 'Yuk bareng-bareng kerjakan capstone project workshop biar lolos review GDE!',
        bio: 'Yuk bareng-bareng kerjakan capstone project workshop biar lolos review GDE!',
        chatOpen: false,
        joinedEmails: [],
        joinRequests: [],
        invitedKeys: []
      }
    ],
    roomMessages: {
      'room-101': [
        {
          id: 'msg-seed-1',
          roomId: 'room-101',
          senderName: 'Nadia Putri',
          senderEmail: 'nadia.putri@ui.ac.id',
          senderUniv: 'Universitas Indonesia',
          senderInitials: 'NP',
          text: 'Halo teman-teman! Kita lagi nyiapin wireframe untuk GEMASTIK XVIII, yang minat di Backend atau Pitch Deck langsung chat di sini ya.',
          createdAt: new Date(now - 2 * HOUR_MS).toISOString()
        },
        {
          id: 'msg-seed-2',
          roomId: 'room-101',
          senderName: 'Dimas Arya',
          senderEmail: 'dimas.arya@itb.ac.id',
          senderUniv: 'ITB',
          senderInitials: 'DA',
          text: 'Siap Nadia! Nanti malam jam 20.00 WIB kita bahas arsitektur API-nya bareng.',
          createdAt: new Date(now - 45 * 60000).toISOString()
        }
      ],
      'room-102': [
        {
          id: 'msg-seed-3',
          roomId: 'room-102',
          senderName: 'Farhan Hakim',
          senderEmail: 'farhan.hakim@ui.ac.id',
          senderUniv: 'Universitas Indonesia',
          senderInitials: 'FH',
          text: 'Selamat datang di room Astra Green Strategy! Kita butuh tambahan ESG Analyst dan Slide Designer.',
          createdAt: new Date(now - 3 * HOUR_MS).toISOString()
        }
      ],
      'room-103': []
    },
    friendsByUser: {},
    dmMessages: {},
    usersByEmail: {},
    feedbacks: [
      {
        id: 'fb-seed-1',
        name: 'Raka Pratama — Fasilkom UI',
        message: 'Tampilan panda & fitur Team Room-nya ngebantu banget buat nyari partner lomba lintas fakultas!',
        createdAt: new Date(now - 5 * HOUR_MS).toISOString()
      }
    ]
  };
}

function normalizeRoomRecord(room) {
  const bioText = String(room.bio || room.note || '').trim();
  const defaultOpen = room.id === 'room-101';
  return {
    ...room,
    note: bioText,
    bio: bioText,
    chatOpen: typeof room.chatOpen === 'boolean' ? room.chatOpen : defaultOpen,
    joinedEmails: Array.isArray(room.joinedEmails) ? room.joinedEmails : [],
    joinRequests: Array.isArray(room.joinRequests) ? room.joinRequests : [],
    invitedKeys: Array.isArray(room.invitedKeys) ? room.invitedKeys : [],
    invitedList: Array.isArray(room.invitedList) ? room.invitedList : []
  };
}

function loadStore() {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(storeFile)) {
      const seed = createSeedStore();
      fs.writeFileSync(storeFile, JSON.stringify(seed, null, 2), 'utf8');
      return seed;
    }
    const raw = fs.readFileSync(storeFile, 'utf8');
    const parsed = JSON.parse(raw);
    const seed = createSeedStore();
    const rawRooms = Array.isArray(parsed.rooms) ? parsed.rooms : seed.rooms;
    return {
      opportunities: Array.isArray(parsed.opportunities) ? parsed.opportunities : seed.opportunities,
      rooms: rawRooms.map(normalizeRoomRecord),
      roomMessages: parsed.roomMessages && typeof parsed.roomMessages === 'object' ? parsed.roomMessages : seed.roomMessages,
      friendsByUser: parsed.friendsByUser && typeof parsed.friendsByUser === 'object' ? parsed.friendsByUser : {},
      dmMessages: parsed.dmMessages && typeof parsed.dmMessages === 'object' ? parsed.dmMessages : {},
      usersByEmail: parsed.usersByEmail && typeof parsed.usersByEmail === 'object' ? parsed.usersByEmail : {},
      feedbacks: Array.isArray(parsed.feedbacks) ? parsed.feedbacks : seed.feedbacks
    };
  } catch (err) {
    console.error('Failed to load store, resetting seed:', err);
    return createSeedStore();
  }
}

let store = loadStore();

function persistStore() {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const tmpFile = storeFile + '.tmp';
    fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpFile, storeFile);
  } catch (err) {
    console.error('Failed to persist store:', err);
  }
}

function getDmThreadKey(idA, idB) {
  return [String(idA).toLowerCase().trim(), String(idB).toLowerCase().trim()].sort().join('__');
}

function getInitials(name = 'MH') {
  return String(name)
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'MH';
}

app.use(express.json({ limit: '6mb' }));
app.use('/vendor/gsap', express.static(gsapDir));
app.use('/vendor/lenis', express.static(lenisDir));
app.use(express.static(publicDir));

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

function broadcast(eventType, payload) {
  const frame = JSON.stringify({ type: eventType, payload });
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(frame);
    }
  });
}

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'ws:connected', payload: { ok: true } }));
});

// -------------------------------------------------------------------
// REST API ENDPOINTS
// -------------------------------------------------------------------
app.get('/api/bootstrap', (req, res) => {
  const email = String(req.query.email || '').toLowerCase().trim();
  const friends = email ? store.friendsByUser[email] || [] : [];
  const savedProfile = email ? store.usersByEmail[email] || null : null;

  res.json({
    opportunities: store.opportunities,
    rooms: store.rooms,
    roomMessages: store.roomMessages,
    feedbacks: store.feedbacks,
    friends,
    savedProfile
  });
});

app.post('/api/user/sync', (req, res) => {
  const user = req.body?.user;
  if (!user || !user.email || !user.name) {
    return res.status(400).json({ error: 'Invalid user payload' });
  }
  const email = String(user.email).toLowerCase().trim();
  const savedIds = Array.isArray(req.body?.savedIds) ? req.body.savedIds : store.usersByEmail[email]?.savedIds || ['opp-1'];

  const rawPhoto = typeof user.photoUrl === 'string' ? user.photoUrl.trim() : '';
  const safePhoto =
    rawPhoto.startsWith('data:image/') ||
    rawPhoto.startsWith('https://') ||
    rawPhoto.startsWith('http://')
      ? rawPhoto
      : '';

  store.usersByEmail[email] = {
    email,
    name: String(user.name).trim(),
    univ: String(user.univ || 'Universitas Indonesia').trim(),
    major: String(user.major || 'Mahasiswa').trim(),
    batch: String(user.batch || '2024').trim(),
    photoUrl: safePhoto,
    interests: Array.isArray(user.interests) ? user.interests : ['Lomba & Kompetisi'],
    skills: Array.isArray(user.skills) ? user.skills : ['Kolaborasi Tim'],
    achievements: Array.isArray(user.achievements) ? user.achievements : [],
    savedIds
  };
  persistStore();
  res.json({ user: store.usersByEmail[email] });
});

app.post('/api/opportunities', (req, res) => {
  const { title, category, organizer, format, days, benefits, initiator } = req.body || {};
  if (!title || !category || !organizer) {
    return res.status(400).json({ error: 'Judul, kategori, dan penyelenggara wajib diisi.' });
  }

  const cleanDays = Math.max(1, Math.min(365, Number(days) || 7));
  const opp = {
    id: `opp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: String(title).trim(),
    category: String(category).trim(),
    organizer: String(organizer).trim(),
    format: String(format || 'Online • Gratis').trim(),
    deadline: Date.now() + cleanDays * DAY_MS,
    benefits: Array.isArray(benefits) && benefits.length ? benefits.map((b) => String(b).trim()).filter(Boolean) : ['Sertifikat Peserta'],
    roomOpeners: initiator?.name
      ? [
          {
            name: String(initiator.name).trim(),
            univ: String(initiator.univ || 'Universitas Indonesia').trim(),
            role: 'Inisiator Info',
            initials: getInitials(initiator.name),
            color: '#4f46e5',
            email: initiator.email ? String(initiator.email).toLowerCase().trim() : ''
          }
        ]
      : []
  };

  store.opportunities.unshift(opp);
  persistStore();
  broadcast('opportunity:created', opp);
  res.status(201).json({ opportunity: opp });
});

app.post('/api/rooms', (req, res) => {
  const { oppId, roomName, neededRoles, note, bio, chatOpen, leader } = req.body || {};
  const opp = store.opportunities.find((o) => o.id === oppId);
  if (!opp || !roomName || !leader?.name) {
    return res.status(400).json({ error: 'Data Team Room tidak lengkap.' });
  }

  const roles = Array.isArray(neededRoles) ? neededRoles.map((r) => String(r).trim()).filter(Boolean) : ['Anggota Tim'];
  const bioText = String(bio || note || 'Mencari rekan tim yang berkomitmen hingga tahap final.').trim();
  const safeChatOpen = Boolean(chatOpen);
  const rawLeaderPhoto = typeof leader.photoUrl === 'string' ? leader.photoUrl.trim() : '';
  const safeLeaderPhoto =
    rawLeaderPhoto.startsWith('data:image/') ||
    rawLeaderPhoto.startsWith('https://') ||
    rawLeaderPhoto.startsWith('http://')
      ? rawLeaderPhoto
      : '';

  const room = {
    id: `room-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    oppId: opp.id,
    oppTitle: opp.title,
    category: opp.category,
    roomName: String(roomName).trim(),
    leaderName: String(leader.name).trim(),
    leaderUniv: String(leader.univ || 'Universitas Indonesia').trim(),
    leaderEmail: String(leader.email || '').toLowerCase().trim(),
    leaderPhotoUrl: safeLeaderPhoto,
    neededRoles: roles.length ? roles : ['Anggota Tim'],
    slotsFilled: 1,
    slotsTotal: Math.max(2, roles.length + 1),
    note: bioText,
    bio: bioText,
    chatOpen: safeChatOpen,
    joinedEmails: leader.email ? [String(leader.email).toLowerCase().trim()] : [],
    joinRequests: [],
    invitedKeys: [],
    invitedList: []
  };

  store.rooms.unshift(room);
  if (!Array.isArray(opp.roomOpeners)) opp.roomOpeners = [];
  opp.roomOpeners.unshift({
    name: room.leaderName,
    univ: room.leaderUniv,
    role: leader.role || 'Team Leader',
    initials: getInitials(room.leaderName),
    color: '#4f46e5',
    email: room.leaderEmail
  });

  if (!store.roomMessages[room.id]) {
    store.roomMessages[room.id] = [
      {
        id: `msg-${Date.now()}`,
        roomId: room.id,
        senderName: room.leaderName,
        senderEmail: room.leaderEmail,
        senderUniv: room.leaderUniv,
        senderInitials: getInitials(room.leaderName),
        isSystem: true,
        text: `Group Room Chat untuk tim "${room.roomName}" otomatis dibuat. ${safeChatOpen ? 'Ketua telah membuka fitur chat — silakan berdiskusi!' : 'Fitur chat saat ini dikunci oleh Ketua sampai dibuka.'}`,
        createdAt: new Date().toISOString()
      }
    ];
  }

  persistStore();
  broadcast('room:created', { room, opportunity: opp, messages: store.roomMessages[room.id] });
  res.status(201).json({ room, opportunity: opp, messages: store.roomMessages[room.id] });
});

app.post('/api/rooms/:roomId/join', (req, res) => {
  const { roomId } = req.params;
  const { userEmail, userName, userUniv, desiredRole, letter } = req.body || {};
  const room = store.rooms.find((r) => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const cleanLetter = String(letter || '').trim();
  if (cleanLetter.length < 10) {
    return res.status(400).json({ error: 'Wajib menuliskan cover letter minimal 10 karakter sebelum bergabung ke tim.' });
  }

  const cleanEmail = String(userEmail || '').toLowerCase().trim();
  const cleanName = String(userName || 'Mahasiswa').trim();
  const cleanUniv = String(userUniv || 'Universitas Indonesia').trim();
  const cleanRole = String(desiredRole || (room.neededRoles && room.neededRoles[0]) || 'Anggota Tim').trim();

  if (!Array.isArray(room.joinedEmails)) room.joinedEmails = [];
  if (!Array.isArray(room.joinRequests)) room.joinRequests = [];

  let alreadyJoined = false;
  if (cleanEmail && room.joinedEmails.includes(cleanEmail)) {
    alreadyJoined = true;
  } else {
    if (cleanEmail) room.joinedEmails.push(cleanEmail);
    if (room.slotsFilled < room.slotsTotal) room.slotsFilled += 1;

    room.joinRequests.unshift({
      id: `req-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      email: cleanEmail,
      name: cleanName,
      univ: cleanUniv,
      role: cleanRole,
      letter: cleanLetter,
      status: 'joined',
      createdAt: new Date().toISOString()
    });

    if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
    store.roomMessages[roomId].push({
      id: `msg-join-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      roomId,
      senderName: cleanName,
      senderEmail: cleanEmail,
      senderUniv: cleanUniv,
      senderInitials: getInitials(cleanName),
      text: `${cleanName} (${cleanUniv}) mengajukan Request to Join sebagai ${cleanRole} dengan letter: "${cleanLetter}"`,
      isSystem: true,
      createdAt: new Date().toISOString()
    });
    persistStore();
    broadcast('room:updated', { room, messages: store.roomMessages[roomId] });
  }

  res.json({ room, alreadyJoined, messages: store.roomMessages[roomId] || [] });
});

app.post('/api/rooms/:roomId/chat-toggle', (req, res) => {
  const { roomId } = req.params;
  const { userEmail, chatOpen } = req.body || {};
  const room = store.rooms.find((r) => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const cleanRequester = String(userEmail || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!cleanRequester || (cleanLeader && cleanRequester !== cleanLeader)) {
    return res.status(403).json({ error: 'Hanya Ketua Room yang dapat membuka atau mengunci fitur chat tim.' });
  }

  room.chatOpen = typeof chatOpen === 'boolean' ? chatOpen : !room.chatOpen;

  if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
  store.roomMessages[roomId].push({
    id: `msg-toggle-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    roomId,
    senderName: room.leaderName,
    senderEmail: room.leaderEmail,
    senderUniv: room.leaderUniv,
    senderInitials: getInitials(room.leaderName),
    isSystem: true,
    text: room.chatOpen
      ? `🔓 Ketua Tim (${room.leaderName}) membuka fitur Group Room Chat. Anggota kini dapat mengirim pesan!`
      : `🔒 Ketua Tim (${room.leaderName}) mengunci fitur Group Room Chat sementara.`,
    createdAt: new Date().toISOString()
  });

  persistStore();
  broadcast('room:updated', { room, messages: store.roomMessages[roomId] });
  res.json({ room, messages: store.roomMessages[roomId] });
});

app.post('/api/rooms/:roomId/invite', (req, res) => {
  const { roomId } = req.params;
  const { leaderEmail, friend } = req.body || {};
  const room = store.rooms.find((r) => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });

  const cleanRequester = String(leaderEmail || '').toLowerCase().trim();
  const cleanLeader = String(room.leaderEmail || '').toLowerCase().trim();
  if (!cleanRequester || (cleanLeader && cleanRequester !== cleanLeader)) {
    return res.status(403).json({ error: 'Hanya Ketua Room yang dapat mengundang teman ke tim ini.' });
  }

  if (!friend || !friend.name) {
    return res.status(400).json({ error: 'Data teman yang diundang tidak valid.' });
  }

  const friendKey = String(friend.friendKey || friend.email || friend.name).toLowerCase().trim();
  if (!Array.isArray(room.invitedKeys)) room.invitedKeys = [];
  if (!Array.isArray(room.invitedList)) room.invitedList = [];
  if (!Array.isArray(room.joinedEmails)) room.joinedEmails = [];

  const alreadyInvited = room.invitedKeys.includes(friendKey);
  if (!alreadyInvited) {
    room.invitedKeys.push(friendKey);
    room.invitedList.unshift({
      friendKey,
      name: String(friend.name).trim(),
      univ: String(friend.univ || 'Kampus').trim(),
      major: String(friend.major || 'Mahasiswa').trim(),
      invitedAt: new Date().toISOString()
    });

    if (friendKey.includes('@') && !room.joinedEmails.includes(friendKey)) {
      room.joinedEmails.push(friendKey);
    }

    if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
    store.roomMessages[roomId].push({
      id: `msg-invite-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      roomId,
      senderName: room.leaderName,
      senderEmail: room.leaderEmail,
      senderUniv: room.leaderUniv,
      senderInitials: getInitials(room.leaderName),
      isSystem: true,
      text: `📩 ${room.leaderName} mengundang ${String(friend.name).trim()} (${String(friend.univ || 'Kampus').trim()}) ke Team Room "${room.roomName}".`,
      createdAt: new Date().toISOString()
    });

    // Also send a DM notification thread entry to the invited friend
    if (cleanRequester) {
      const threadKey = getDmThreadKey(cleanRequester, friendKey);
      if (!Array.isArray(store.dmMessages[threadKey])) store.dmMessages[threadKey] = [];
      const dmMsg = {
        id: `dm-invite-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        threadKey,
        senderEmail: cleanRequester,
        senderName: room.leaderName,
        senderUniv: room.leaderUniv,
        senderInitials: getInitials(room.leaderName),
        text: `Halo ${String(friend.name).trim()}! Saya mengundang kamu bergabung ke tim "${room.roomName}" untuk "${room.oppTitle}". Yuk masuk ke Group Room Chat tim kami!`,
        createdAt: new Date().toISOString()
      };
      store.dmMessages[threadKey].push(dmMsg);
      broadcast('dm:message', dmMsg);
    }

    persistStore();
    broadcast('room:updated', { room, messages: store.roomMessages[roomId] });
  }

  res.json({ room, alreadyInvited, messages: store.roomMessages[roomId] || [] });
});

app.get('/api/rooms/:roomId/messages', (req, res) => {
  const { roomId } = req.params;
  res.json({ messages: store.roomMessages[roomId] || [] });
});

app.post('/api/rooms/:roomId/messages', (req, res) => {
  const { roomId } = req.params;
  const { senderName, senderEmail, senderUniv, text } = req.body || {};
  const room = store.rooms.find((r) => r.id === roomId);
  if (!room) return res.status(404).json({ error: 'Room tidak ditemukan.' });
  if (!room.chatOpen) {
    return res.status(403).json({ error: 'Fitur chat tim sedang dikunci oleh Ketua Tim.' });
  }
  if (!text || !String(text).trim()) return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });

  const msg = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    roomId,
    senderName: String(senderName || 'Mahasiswa').trim(),
    senderEmail: String(senderEmail || '').toLowerCase().trim(),
    senderUniv: String(senderUniv || 'Kampus').trim(),
    senderInitials: getInitials(senderName || 'MH'),
    text: String(text).trim(),
    createdAt: new Date().toISOString()
  };

  if (!Array.isArray(store.roomMessages[roomId])) store.roomMessages[roomId] = [];
  store.roomMessages[roomId].push(msg);
  persistStore();
  broadcast('room:message', msg);
  res.status(201).json({ message: msg });
});

// Friends & Direct Chat
app.get('/api/friends', (req, res) => {
  const email = String(req.query.email || '').toLowerCase().trim();
  if (!email) return res.json({ friends: [], messagesByFriend: {} });
  const friends = store.friendsByUser[email] || [];
  const messagesByFriend = {};
  friends.forEach((f) => {
    const key = getDmThreadKey(email, f.friendKey);
    messagesByFriend[f.friendKey] = store.dmMessages[key] || [];
  });
  res.json({ friends, messagesByFriend });
});

app.post('/api/friends/add', (req, res) => {
  const { userEmail, friend } = req.body || {};
  const cleanEmail = String(userEmail || '').toLowerCase().trim();
  if (!cleanEmail || !friend?.name) {
    return res.status(400).json({ error: 'Data teman tidak valid.' });
  }

  const friendKey = String(friend.friendKey || friend.email || friend.id || friend.name).toLowerCase().trim();
  if (!Array.isArray(store.friendsByUser[cleanEmail])) {
    store.friendsByUser[cleanEmail] = [];
  }

  const exists = store.friendsByUser[cleanEmail].some((f) => f.friendKey === friendKey);
  if (!exists) {
    store.friendsByUser[cleanEmail].unshift({
      friendKey,
      name: String(friend.name).trim(),
      univ: String(friend.univ || 'Universitas Indonesia').trim(),
      major: String(friend.major || friend.role || 'Mahasiswa').trim(),
      skills: Array.isArray(friend.skills) ? friend.skills : [],
      initials: getInitials(friend.name),
      addedAt: new Date().toISOString()
    });
    persistStore();
  }

  res.json({ friends: store.friendsByUser[cleanEmail], added: !exists });
});

app.post('/api/friends/remove', (req, res) => {
  const { userEmail, friendKey } = req.body || {};
  const cleanEmail = String(userEmail || '').toLowerCase().trim();
  const cleanKey = String(friendKey || '').toLowerCase().trim();
  if (!cleanEmail || !cleanKey) return res.status(400).json({ error: 'Parameter tidak valid.' });

  store.friendsByUser[cleanEmail] = (store.friendsByUser[cleanEmail] || []).filter((f) => f.friendKey !== cleanKey);
  persistStore();
  res.json({ friends: store.friendsByUser[cleanEmail] });
});

app.get('/api/friends/dm', (req, res) => {
  const userEmail = String(req.query.userEmail || '').toLowerCase().trim();
  const friendKey = String(req.query.friendKey || '').toLowerCase().trim();
  if (!userEmail || !friendKey) return res.json({ messages: [] });
  const key = getDmThreadKey(userEmail, friendKey);
  res.json({ messages: store.dmMessages[key] || [] });
});

app.post('/api/friends/dm', (req, res) => {
  const { userEmail, senderName, senderUniv, friendKey, text } = req.body || {};
  const cleanUser = String(userEmail || '').toLowerCase().trim();
  const cleanFriend = String(friendKey || '').toLowerCase().trim();
  if (!cleanUser || !cleanFriend || !text || !String(text).trim()) {
    return res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
  }

  const threadKey = getDmThreadKey(cleanUser, cleanFriend);
  if (!Array.isArray(store.dmMessages[threadKey])) store.dmMessages[threadKey] = [];
  const msg = {
    id: `dm-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    threadKey,
    senderEmail: cleanUser,
    senderName: String(senderName || 'Mahasiswa').trim(),
    senderUniv: String(senderUniv || 'Kampus').trim(),
    senderInitials: getInitials(senderName || 'MH'),
    text: String(text).trim(),
    createdAt: new Date().toISOString()
  };
  store.dmMessages[threadKey].push(msg);
  persistStore();
  broadcast('dm:message', msg);
  res.status(201).json({ message: msg });
});

// ClaudeHolic Feedback / Community Messages (Persisted across reloads)
app.get('/api/feedback', (_req, res) => {
  res.json({ feedbacks: store.feedbacks });
});

app.post('/api/feedback', (req, res) => {
  const { name, message } = req.body || {};
  if (!message || !String(message).trim()) {
    return res.status(400).json({ error: 'Saran atau pesan tidak boleh kosong.' });
  }
  const entry = {
    id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: String(name || 'Mahasiswa').trim(),
    message: String(message).trim(),
    createdAt: new Date().toISOString()
  };
  store.feedbacks.unshift(entry);
  persistStore();
  broadcast('feedback:created', entry);
  res.status(201).json({ feedback: entry });
});

const ZIP_CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32Buffer(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    crc = ZIP_CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function toDosTimeDate(date) {
  const year = Math.max(1980, date.getFullYear());
  const dosTime =
    ((date.getHours() & 0x1f) << 11) |
    ((date.getMinutes() & 0x3f) << 5) |
    ((date.getSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((date.getMonth() + 1) & 0x0f) << 5) |
    (date.getDate() & 0x1f);
  return { dosTime, dosDate };
}

function collectAllowlistedProjectFiles() {
  const entries = [];
  const rootAllowlist = ['server.js', 'package.json', 'metadata.json', 'README.md', '.env.example', '.gitignore'];

  for (const relName of rootAllowlist) {
    const absPath = path.resolve(__dirname, relName);
    if (!absPath.startsWith(__dirname + path.sep)) continue;
    try {
      const st = fs.lstatSync(absPath);
      if (st.isFile() && !st.isSymbolicLink()) {
        entries.push({ zipPath: `TK-Claudeholic/${relName}`, absPath, mtime: st.mtime });
      }
    } catch {
      // Skip missing optional root files
    }
  }

  const walkPublic = (dirPath, relPrefix) => {
    let items = [];
    try {
      items = fs.readdirSync(dirPath, { withFileTypes: true });
    } catch {
      return;
    }
    items.sort((a, b) => a.name.localeCompare(b.name));
    for (const item of items) {
      if (item.name.startsWith('.')) continue;
      if (item.name === 'node_modules' || item.name.endsWith('.zip') || item.name.endsWith('.log')) continue;
      const absChild = path.resolve(dirPath, item.name);
      if (!absChild.startsWith(publicDir + path.sep)) continue;
      let st;
      try {
        st = fs.lstatSync(absChild);
      } catch {
        continue;
      }
      if (st.isSymbolicLink()) continue;
      const nextRel = `${relPrefix}/${item.name}`;
      if (st.isDirectory()) {
        walkPublic(absChild, nextRel);
      } else if (st.isFile()) {
        entries.push({ zipPath: `TK-Claudeholic/${nextRel}`, absPath: absChild, mtime: st.mtime });
      }
    }
  };

  walkPublic(publicDir, 'public');
  return entries;
}

function buildProjectZipBuffer() {
  const files = collectAllowlistedProjectFiles();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const file of files) {
    const raw = fs.readFileSync(file.absPath);
    const deflated = zlib.deflateRawSync(raw);
    const useDeflate = deflated.length < raw.length;
    const compressed = useDeflate ? deflated : raw;
    const method = useDeflate ? 8 : 0;
    const crc = crc32Buffer(raw);
    const { dosTime, dosDate } = toDosTimeDate(file.mtime || new Date());
    const nameBuf = Buffer.from(file.zipPath, 'utf8');

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(raw.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(raw.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    localParts.push(localHeader, nameBuf, compressed);
    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralDirBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDirBuf, eocd]);
}

app.get('/api/download-project.zip', (_req, res) => {
  try {
    const zipBuffer = buildProjectZipBuffer();
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', 'attachment; filename="TK-Claudeholic.zip"');
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Length', String(zipBuffer.length));
    res.send(zipBuffer);
  } catch (err) {
    console.error('Failed to build project zip:', err);
    res.status(500).json({ error: 'Gagal menyiapkan arsip ZIP proyek.' });
  }
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
