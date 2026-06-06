// app/data.js
export const allProjects = [
  { 
    title: "E-Commerce OS", 
    category: "Full Stack", 
    tech: ["Next.js", "Stripe"],
    about: "Institutional-grade commerce engine with sub-second LCP and multi-region edge deployment.",
    code: "const session = await stripe.checkout.sessions.create({ mode: 'payment', success_url });",
    link: "/ecommerce-pro",
    type: "main"
  },
  { 
    title: "Web3 Terminal", 
    category: "Blockchain", 
    tech: ["Solidity", "Ether.js"],
    about: "Decentralized analytics terminal for real-time mempool monitoring and MEV protection.",
    code: "const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);",
    type: "main"
  },
  { 
    title: "Modern UI/UX Interface", 
    category: "Frontend", 
    tech: ["Tailwind", "Framer"],
    about: "Spatial design system focusing on glassmorphism, adaptive layouts, and high-fidelity motion.",
    code: "<motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 300 }} />",
    type: "main"
  },
  { 
    title: "AI Chatbot", 
    category: "AI", 
    tech: ["OpenAI", "Next.js"], 
    about: "Custom RAG implementation using vector embeddings for deep context awareness in enterprise docs.", 
    code: "const response = await openai.chat.completions.create({ model: 'gpt-4-turbo-preview' });", 
    type: "extra" 
  },
  { 
    title: "Crypto Tracker", 
    category: "Web3", 
    tech: ["React", "Chart.js"], 
    about: "Low-latency dashboard with WebSockets for real-time order book visualization and price action alerts.", 
    code: "const ws = new WebSocket('wss://stream.binance.com');", 
    type: "extra" 
  },
  { 
    title: "Fitness App", 
    category: "Mobile", 
    tech: ["Expo", "Node.js"], 
    about: "Biometric synchronization engine that maps heart rate variability (HRV) to dynamic workout intensities.", 
    code: "navigator.geolocation.getCurrentPosition((pos) => trackRun(pos.coords));", 
    type: "extra" 
  },
  { 
    title: "Saas Dashboard", 
    category: "Full Stack", 
    tech: ["Next.js", "PostgreSQL"], 
    about: "Multi-tenant B2B platform with granular RBAC (Role-Based Access Control) and real-time audit logs.", 
    code: "export const dynamic = 'force-dynamic'; // Optimizing for real-time edge updates", 
    type: "extra" 
  },
  { 
    title: "Portfolio 2026", 
    category: "Frontend", 
    tech: ["Three.js", "React"], 
    about: "Immersive WebGL experience using 3D shaders and spatial audio for interactive storytelling.", 
    code: "<Canvas shadowMap> <PerspectiveCamera makeDefault position={[0, 0, 5]} /> </Canvas>", 
    type: "extra" 
  },
  { 
    title: "Job Portal", 
    category: "Backend", 
    tech: ["Node.js", "Redis"], 
    about: "Distributed matching system using BullMQ for high-concurrency resume parsing and job alerts.", 
    code: "const jobQueue = new Queue('processing', { connection: redisClient });", 
    type: "extra" 
  },
  { 
    title: "Social Media", 
    category: "Full Stack", 
    tech: ["Firebase", "React"], 
    about: "Decentralized architecture with optimistic UI updates and end-to-end encrypted direct messaging.", 
    code: "const postRef = await addDoc(collection(db, 'feed'), { text, timestamp: serverTimestamp() });", 
    type: "extra" 
  },
  { 
    title: "Music Player", 
    category: "Frontend", 
    tech: ["Web Audio API"], 
    about: "Browser-based engine with FFT (Fast Fourier Transform) visualizers and custom gain-stage processing.", 
    code: "const gainNode = audioCtx.createGain(); source.connect(gainNode).connect(audioCtx.destination);", 
    type: "extra" 
  },
  { 
    title: "Real Estate", 
    category: "Frontend", 
    tech: ["Google Maps", "React"], 
    about: "Geo-spatial property engine with cluster-based markers and advanced radius-search algorithms.", 
    code: "const bounds = new google.maps.LatLngBounds(); markers.forEach(m => bounds.extend(m.pos));", 
    type: "extra" 
  },
  { 
    title: "Task Manager", 
    category: "Full Stack", 
    tech: ["Prisma", "TRPC"], 
    about: "Hyper-responsive Kanban with type-safe API calls and real-time state synchronization across devices.", 
    code: "const update = await prisma.task.update({ where: { id }, data: { status: 'IN_PROGRESS' } });", 
    type: "extra" 
  }
  ,
  { title: "Key Locker", category: "Security", tech: ["React","Crypto"], about: "Client-side encrypted vault with PBKDF2 and AES-GCM for secrets.", code: "const cipher = await crypto.subtle.encrypt({ name:'AES-GCM', iv }, key, data);", type: "extra" },
  { title: "Blog Platform", category: "CMS", tech: ["Next.js","Markdown"], about: "Static-first blog engine with MDX rendering and ISR for performance.", code: "const mdx = await compileMDX({ source });", type: "extra" },
  { title: "Arcade Game", category: "Game", tech: ["Canvas","React"], about: "Retro arcade built with Canvas loop and sprite collisions.", code: "const loop = () => { ctx.clearRect(0,0,w,h); requestAnimationFrame(loop); };", type: "extra" },
  { title: "News Portal", category: "Content", tech: ["Next.js","RSS"], about: "Aggregated headlines with RSS feeds and category filters.", code: "const feed = await fetch('/api/rss').then(r=>r.text());", type: "extra" },
  { title: "Travel Booking", category: "Booking", tech: ["Next.js","Stripe"], about: "Itineraries, search filters, and secure checkout for bookings.", code: "await stripe.paymentIntents.create({ amount, currency });", type: "extra" },
  { title: "Food Delivery", category: "Commerce", tech: ["Next.js","Stripe"], about: "Menu browsing, cart, and real-time order tracking.", code: "const cart = setItems(prev=>[...prev,item]);", type: "extra" },
  { title: "Chat App", category: "Realtime", tech: ["WebSocket","React"], about: "WebSocket powered rooms with typing and presence indicators.", code: "const ws = new WebSocket(url); ws.onmessage = e => setMsgs(m=>[...m,e.data]);", type: "extra" },
  { title: "Video Streaming", category: "Media", tech: ["HLS","Next.js"], about: "Adaptive bitrate streaming with HLS and custom player.", code: "video.src = '/stream.m3u8';", type: "extra" },
  { title: "Learning Platform", category: "EduTech", tech: ["Next.js","Stripe"], about: "Course pages, progress tracking, and secure enrollments.", code: "await fetch('/api/progress', { method:'POST', body: JSON.stringify({id}) });", type: "extra" },
  { title: "Finance Dashboard", category: "Analytics", tech: ["React","D3.js"], about: "KPIs, charts, and alerts with role-based widgets.", code: "select(svg).append('path').datum(data).attr('d',line);", type: "extra" },
  { title: "Weather App", category: "Frontend", tech: ["React","OpenWeather"], about: "City search, forecasts, and geolocation-based updates.", code: "const res = await fetch(`/api/weather?city=${q}`);", type: "extra" },
  { title: "Calendar App", category: "Productivity", tech: ["React","DateFns"], about: "Events, reminders, and drag-and-drop scheduling.", code: "addDays(new Date(), 7);", type: "extra" },
  { title: "Notes App", category: "Productivity", tech: ["React","IndexedDB"], about: "Offline-first notes with IndexedDB synchronization.", code: "const db = await openDB('notes',1);", type: "extra" },
  { title: "Photo Gallery", category: "Frontend", tech: ["React","Cloudinary"], about: "Masonry grid with lazy-loading and responsive images.", code: "const url = buildUrl(publicId,{ transformations });", type: "extra" },
  { title: "Forum", category: "Community", tech: ["Next.js","Firebase"], about: "Threads, replies, and moderation with real-time updates.", code: "await setDoc(doc(db,'threads',id), payload);", type: "extra" },
  { title: "Marketplace", category: "Commerce", tech: ["Next.js","Stripe"], about: "Listings, search, and escrow-based payments.", code: "await fetch('/api/listings');", type: "extra" },
  { title: "Helpdesk", category: "Support", tech: ["Next.js","PostgreSQL"], about: "Tickets, SLA tracking, and agent dashboards.", code: "await prisma.ticket.create({ data });", type: "extra" },
  { title: "CRM", category: "B2B", tech: ["Next.js","PostgreSQL"], about: "Contacts, pipelines, and activity logs.", code: "await prisma.contact.update({ where:{id}, data });", type: "extra" },
  { title: "IoT Dashboard", category: "IoT", tech: ["MQTT","React"], about: "Sensor telemetry, device control, and alerts.", code: "client.subscribe('devices/#');", type: "extra" },
  { title: "Smart Home", category: "IoT", tech: ["MQTT","React"], about: "Scenes, schedules, and state sync across devices.", code: "await fetch('/api/devices/toggle',{ method:'POST' });", type: "extra" },
  { title: "Code Editor", category: "DevTools", tech: ["Monaco","React"], about: "In-browser editor with syntax highlight and lint.", code: "monaco.editor.create(container,{ language:'javascript' });", type: "extra" },
  { title: "Email Client", category: "Frontend", tech: ["IMAP","React"], about: "Threaded conversations, labels, and search.", code: "await fetch('/api/mail');", type: "extra" },
  { title: "DevOps Monitor", category: "Analytics", tech: ["Prometheus","Grafana"], about: "Metrics, alerts, and deployments overview.", code: "await fetch('/api/metrics');", type: "extra" },
  { title: "Logistics Tracker", category: "Operations", tech: ["Maps","React"], about: "Route planning and delivery status tracking.", code: "new google.maps.Marker({ position });", type: "extra" },
  { title: "Inventory Manager", category: "Operations", tech: ["Next.js","Prisma"], about: "Stock levels, suppliers, and reorder alerts.", code: "await prisma.item.update({ where:{id}, data:{ qty } });", type: "extra" },
  { title: "Banking App", category: "Finance", tech: ["React","Crypto"], about: "Secure sessions, accounts, and transfers.", code: "await fetch('/api/transfer',{ method:'POST', body });", type: "extra" },
  { title: "Healthcare Portal", category: "Health", tech: ["Next.js","FHIR"], about: "Patient records, appointments, and prescriptions.", code: "await fetch('/api/fhir/patient');", type: "extra" },
  { title: "Music Streaming", category: "Media", tech: ["HLS","React"], about: "Playlists, like, and background playback.", code: "audio.play();", type: "extra" },
  { title: "Podcast App", category: "Media", tech: ["RSS","React"], about: "Episode feeds and offline downloads.", code: "await caches.open('podcast');", type: "extra" },
  { title: "Recipe App", category: "Lifestyle", tech: ["React","Node.js"], about: "Ingredients lists, timers, and saved recipes.", code: "setTimeout(step, ms);", type: "extra" },
  { title: "Portfolio Classic", category: "Frontend", tech: ["React","CSS"], about: "Classic grid layout with filterable projects.", code: "setFilter(f);", type: "extra" },
  { title: "File Manager", category: "Productivity", tech: ["React","Node.js"], about: "Folders, uploads, and sharing.", code: "await fetch('/api/upload',{ method:'POST' });", type: "extra" },
  { title: "URL Shortener", category: "Utility", tech: ["Next.js","Redis"], about: "Short links with analytics and QR.", code: "await redis.set(code, url);", type: "extra" },
  { title: "QR Generator", category: "Utility", tech: ["React","Canvas"], about: "Generate and download QR codes.", code: "canvas.toDataURL('image/png');", type: "extra" },
  { title: "ToDo App", category: "Productivity", tech: ["React","Node.js"], about: "Tasks, priorities, and reminders.", code: "await fetch('/api/todos');", type: "extra" },
  { title: "Kanban Board", category: "Productivity", tech: ["React","Dnd"], about: "Drag-and-drop columns and cards.", code: "onDragEnd(result);", type: "extra" },
  { title: "E-Library", category: "EduTech", tech: ["React","Firebase"], about: "Books, search, and favorites.", code: "await getDocs(collection(db,'books'));", type: "extra" },
  { title: "Ticketing System", category: "Support", tech: ["Next.js","PostgreSQL"], about: "Issue tracking and status updates.", code: "await prisma.ticket.update({ where:{ id }, data });", type: "extra" },
  { title: "Event Planner", category: "Productivity", tech: ["React","DateFns"], about: "Events timeline and RSVP.", code: "format(new Date(),'yyyy-MM-dd');", type: "extra" },
  { title: "Hotel Booking", category: "Booking", tech: ["Next.js","Stripe"], about: "Rooms search and reservation flow.", code: "await fetch('/api/hotels');", type: "extra" },
  { title: "Taxi Booking", category: "Transport", tech: ["Maps","React"], about: "Pickup, dropoff, and fare estimation.", code: "await fetch('/api/ride');", type: "extra" },
  { title: "Ride Sharing", category: "Transport", tech: ["Maps","React"], about: "Pooling, routes, and payments.", code: "await fetch('/api/pool');", type: "extra" },
  { title: "Map Navigator", category: "Utility", tech: ["Maps","React"], about: "Directions and geocoding.", code: "await fetch('/api/geo?q=...');", type: "extra" }
];
