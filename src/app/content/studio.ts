const photographyServices = [
    'Wedding photography', 'Candid wedding photography', 'Wedding videography',
    'Traditional & Telugu weddings', 'Pre-wedding shoots', 'Engagement',
    'Maternity', 'Baby shower', 'Baby & kids', 'Puberty ceremony', 'Corporate events', 'Devotional events'
];

export const studio = {
    name: 'AK Photography', location: 'Ongole, Andhra Pradesh', headline: 'Photography in Ongole',
    established: 2010, phone: '+919963716293', phoneDisplay: '+91 99637 16293',
    photographyServices,
    awards: [] as { state: string; title: string; issuer: string; year: number; badge?: string }[],
    introduction: 'For the big celebrations and the quiet moments in between.',
    whatsapp: '', email: '', serviceAreas: ['Ongole'], api: '/api/enquiries',
    instagram: 'https://www.instagram.com/ak_photography_ongole_/', youtube: 'https://www.youtube.com/@akphotographyongole',
    instagramPosts: [] as {
        title: string;
        url: string;
    }[], services: [...photographyServices, 'Couple shoot', 'Portrait session', 'Family & event photography', 'Event videography', 'Drone filming', 'Song shoot', 'Other'],
    about: 'AK Photography has been based in Ongole, Andhra Pradesh, since 2010. Our work moves between wedding mandaps, family celebrations and outdoor locations, from a single bridal portrait to a song filmed across several scenes.',
    coverage: [
        { service: 'Wedding photography', title: 'Ceremonies & candid moments', description: 'A wide frame holds the whole mandap. A closer one catches your mother’s expression as you exchange garlands. Tell us which rituals to expect and who you want in the family portraits.' },
        { service: 'Couple shoot', title: 'Portraits for two', description: 'Choose a place where you already feel at ease together. A walk along the shore or a stop at your usual tea stall gives you something familiar to do while the camera follows.' },
        { service: 'Portrait session', title: 'Bridal & individual portraits', description: 'Bring the details you want to remember up close, from a handwoven border to a piece of family jewellery. For a full-length portrait, leave room around the outfit so its shape comes through.' },
        { service: 'Event videography', title: 'Wedding & celebration films', description: 'For a wedding, birthday or housewarming, tell us which moments you want to hear again. Knowing when a speech, song or ritual begins helps us plan where to film and whose reactions to look for.' },
        { service: 'Drone filming', title: 'A view from above', description: 'An aerial opening can show how a venue sits within its surroundings before the film moves in among the guests. Share the location early so we can discuss flight permissions, the weather and where a drone can safely take off.' },
        { service: 'Song shoot', title: 'Pre-wedding & cover songs', description: 'Start with a song you both love. We can plan a location for each verse, leave time for outfit changes and repeat a movement to the same line of music so the shots cut together on the beat.' }
    ],
    experience: [
        ['Before the shoot', 'Share the ceremony timings and a short list of family groups. If two events happen at different venues, include the travel time between them.'],
        ['During the shoot', 'Ask someone who knows both families to gather people for group photographs. Once everyone is together, start with the largest group so older relatives can sit down first.'],
        ['After the shoot', 'When choosing photographs for an album, start with one image that places you at the venue. Follow it with faces, small details and a final frame that feels like the end of your day.']
    ],
    faqs: [] as {
        question: string;
        answer: string;
    }[],
    hero: { image: 'photo-1519741497674-611481863552', mobile: 'photo-1519741497674-611481863552', focus: '50% 52%', mobileFocus: '52% 50%', alt: 'Wedding celebration with floral decorations' }
};
export interface Film {
    id: string;
    title: string;
    duration: string;
}
export const films: Film[] = [
    {"id": "Mttz9zzDHXY", "title": "Rajesh & Deepthi · Sangeet", "duration": "2:14"},
    {"id": "S16av9ZzYKs", "title": "Rajesh & Deepthi · Engagement", "duration": "7:00"},
    {"id": "puNv6UANHNc", "title": "Manoj & Sagarika · Wedding", "duration": "6:43"},
    {"id": "yy4GR4c9ZlM", "title": "Mounika’s Sreemantham", "duration": "3:37"},
    {"id": "GX2T3mhmZrM", "title": "Chandra Sekhar & Venkata Pavani · Pre-wedding", "duration": "3:18"},
    {"id": "Ls8-KdJNVlM", "title": "Karthik & Sirisha · Pre-wedding", "duration": "3:34"},
    {"id": "3tWHgxO55kQ", "title": "Harish & Lakshmi · Pre-wedding", "duration": "3:37"},
    {"id": "sLrY6rr6nS4", "title": "Avyan’s birthday", "duration": "2:11"},
    {"id": "dSJ9He5fXaw", "title": "Endayya Saami · Aravindh & Manasvini", "duration": "1:20"},
    {"id": "tUrUgdxmuYY", "title": "Hello Guru Prema Kosam · Aravindh & Manasvini", "duration": "2:56"},
    {"id": "uG6xCOR3TQA", "title": "Nikhil & Sowjanya · Pre-wedding", "duration": "3:50"},
    {"id": "wUCfMxraf0E", "title": "SreeNanda & Rohini · Pre-wedding", "duration": "3:29"},
    {"id": "M9a_kpv2pAM", "title": "Ravi Teja & Gayathri · Engagement", "duration": "3:04"},
    {"id": "zMPT5kyGfqI", "title": "Poorvika’s haldi", "duration": "2:27"},
    {"id": "MbAQ0_b7GE4", "title": "Pavan & Priyanaka · Wedding", "duration": "5:44"},
    {"id": "e205Q3Lojqc", "title": "Manohar & Priya · Pre-wedding", "duration": "3:02"},
    {"id": "en3WFrow_AA", "title": "Srinivasulu & Udaya Krishna · Pre-wedding", "duration": "3:17"},
    {"id": "JWcQ81O7P60", "title": "Deepthi & Pavan · Wedding", "duration": "10:27"},
    {"id": "BUTa2mvXCgw", "title": "Urike Urike · Deepthi & Pavan", "duration": "3:40"},
    {"id": "K2nl75SVGWg", "title": "Pavan & Deepthi · Sangeet", "duration": "2:45"},
    {"id": "WSAfkIhQUXw", "title": "Deepthi’s haldi", "duration": "2:57"},
    {"id": "ataY2fycfcU", "title": "Avinash & Vishnu Priya · Wedding", "duration": "4:54"},
    {"id": "CBdiIv1eirY", "title": "Vishnu Priya’s haldi", "duration": "3:45"},
    {"id": "_yOtr3ONg0w", "title": "Naveen & Jyothsna · Wedding", "duration": "7:39"},
    {"id": "o__F9JCuCKQ", "title": "Mahendra & Jyothi · Wedding", "duration": "5:29"},
    {"id": "l73HaESd9xk", "title": "Gnaneshwar & Sowmya · Wedding", "duration": "7:01"},
    {"id": "Sc2UdPJeOQw", "title": "Sandeep & Swetha · Wedding", "duration": "7:37"},
    {"id": "yTxQDtz_5ow", "title": "Praveen & Meena · Pre-wedding", "duration": "3:14"},
    {"id": "Hx-shfxHL0w", "title": "Prathyusha & Nihar · Engagement", "duration": "4:35"},
    {"id": "CWAAGX6Iscw", "title": "Yegnesh · Pre-wedding", "duration": "3:17"},
    {"id": "OWleoZoPuJ8", "title": "Hitharth 3rd Pre-Birthday Cenimatic film", "duration": "4:10"},
    {"id": "pzppbxFlatg", "title": "Ramya & Raju Haldi Highlights", "duration": "2:43"},
    {"id": "sdDloVSe5DU", "title": "Best Christian Wedding Film Satya & Kavya", "duration": "5:47"},
    {"id": "IKrx3erpvuA", "title": "Raj & Sravya Wedding Teaser", "duration": "8:30"},
    {"id": "-PIL3YXfmaU", "title": "Nirvi Birthday Teaser", "duration": "2:58"},
    {"id": "0Wu3Tsmrq-s", "title": "Avyan 1st Pre - Birthday Shoot", "duration": "3:19"},
    {"id": "qnOzE95aWe4", "title": "Hareesh + Radhika Pre Wedding Song", "duration": "3:33"},
    {"id": "TVOw2THmXmk", "title": "Gnaneshwar +  Sowmya  Pre Wedding Song", "duration": "3:38"},
    {"id": "V7mhMc7v45c", "title": "Krishna kanth + Vineetha Pre Wedding Song", "duration": "3:54"},
    {"id": "vpiCP8HYtNI", "title": "Chandra & Jhansi Wedding Film", "duration": "4:49"},
    {"id": "tHxJzKyi9Bs", "title": "Hrudayama - Full Video", "duration": "3:31"},
    {"id": "LP89oiarGy8", "title": "Anuvanuvuu Telugu Lyrics", "duration": "4:15"},
    {"id": "33JJ1MI5PoY", "title": "Naga Teja & Sravya Wedding Film", "duration": "4:30"},
    {"id": "3lPCZE_IBnQ", "title": "Pranavalaya - Video Song", "duration": "3:27"},
    {"id": "aqMVvULvQOM", "title": "Akhil + Supriya  Pre Wedding Song", "duration": "3:37"},
    {"id": "obOGT7eSgRY", "title": "Harish+Divya pre wedding song", "duration": "4:04"},
    {"id": "3tyMwctXZQE", "title": "Akhil & Supriya Wedding Film", "duration": "6:03"},
    {"id": "KrSLd_xp_lw", "title": "Chandra + Lakshmi Pre wedding song", "duration": "3:12"},
    {"id": "yKpiFeeIkUE", "title": "Nagarjuna + Sukanya Pre Wedding Song", "duration": "3:40"},
    {"id": "2d6khP-fcUs", "title": "Siva + Priya Post Wedding Song", "duration": "2:58"},
    {"id": "EGsM2aBi8pk", "title": "Suresh + Sai Deepthi Engagement Teaser", "duration": "4:00"},
    {"id": "vmmD59EkQ2k", "title": "Dr. Sravani 💕 Dr. RangaRoy Wedding Teaser", "duration": "5:15"},
    {"id": "N8dPPY-HS9o", "title": "Vishnu + Bhanu Wedding Teaser Ak Photography Ongole", "duration": "4:51"},
    {"id": "Q8103QO1lkw", "title": "Dr. Sarath + Dr. Asha Wedding Cinematic Highlights", "duration": "7:35"},
    {"id": "5xHDLke3BeE", "title": "Vishnu Reddy Daka ❤️ Bhanu Pre Wedding Shoot", "duration": "3:19"},
    {"id": "jBpvX2FjPP4", "title": "Ay Pilla Pre Wedding Song  Aditya+Srivalli", "duration": "4:06"},
    {"id": "NV9zkq2Vyno", "title": "Bhargav + Sahithi Sangeeth Teaser", "duration": "4:52"},
    {"id": "Vh6YCPdPMgQ", "title": "UmaMahesh + Mahalakshmi Engagement Teaser", "duration": "3:40"},
    {"id": "tk28w-UzTgU", "title": "Rohan+Sahithi Wedding Teaser", "duration": "5:18"},
    {"id": "9rOoVcQOrc4", "title": "Anugna + Manikanta Wedding Teaser", "duration": "3:35"},
    {"id": "r5OB62HXh-Q", "title": "Sai + Bhavana  Wedding Highlights", "duration": "4:12"},
    {"id": "iAm3CrUdbx8", "title": "Ashok + Navya Pre Wedding Song", "duration": "3:34"},
    {"id": "egeEs137vEw", "title": "Rohan + Sahithi Pre Wedding Song", "duration": "3:41"},
    {"id": "Vp5grUSjUQo", "title": "Rohan + Sahithi Save the date video", "duration": "0:59"},
    {"id": "3a1_GedgyYg", "title": "Sai + Bhavana", "duration": "3:21"},
    {"id": "QOhi4zNWegs", "title": "Heeriye Pre Wedding Song Basha + Siddika", "duration": "2:09"},
    {"id": "0HqgdQwlHjc", "title": "Basha + Siddika Engagement Teaser", "duration": "3:00"},
    {"id": "oRI1slmXT_8", "title": "Pariniti Half Saree Ceremony Pree Shoot Song", "duration": "2:36"},
    {"id": "S0g5GBcCNvU", "title": "Uma Mahesh + Mahalakshmi Pre wedding Song", "duration": "3:09"},
    {"id": "rME9S_dbX7A", "title": "Nagaraju + Gayathri Pre Wedding Song", "duration": "4:10"},
    {"id": "gWhHPJWr9kw", "title": "Narendra + Nikhila Wedding Teaser", "duration": "5:20"},
    {"id": "ew1lNV7bMgc", "title": "Venkatesh + Suma Reception Teaser", "duration": "4:15"},
    {"id": "5pfDOjKeVa0", "title": "Venkatesh + Suma Wedding Teaser", "duration": "3:37"},
    {"id": "_YngiKCB1Q8", "title": "Sindhu + Mahesh Pre wedding song", "duration": "3:13"},
    {"id": "_ES5QfsXHm4", "title": "Sai + Ramya Wedding Teaser", "duration": "3:56"},
    {"id": "MRUKOA8JUAc", "title": "Pavan & Sowmya Pre Wedding Song", "duration": "3:54"},
    {"id": "XQKXN2n_YAo", "title": "Bhargav & Sahithi Wedding Teaser", "duration": "4:57"},
    {"id": "djb342YQ0R0", "title": "Sowmya + Pavan Engagement Teaser", "duration": "3:48"},
    {"id": "CGBb6EWR3pM", "title": "Vamsi & Sravya Wedding teaser", "duration": "5:25"},
    {"id": "F4XYy4EKdxE", "title": "Vedhansh Krishna Pre birthaday Song", "duration": "3:18"},
    {"id": "bpSt7JjIYoE", "title": "Bhargav Engagement Funny Video", "duration": "2:25"},
    {"id": "jr4hlrUPCag", "title": "Bhargav + Sahithi Engagement Teaser", "duration": "4:28"},
    {"id": "vSFqrMio7Hc", "title": "Sai Charan + Sai Divya Wedding  Teaser", "duration": "7:06"},
    {"id": "xSzC-4J1W_M", "title": "Rana Shourya 1st Birthday Teaser", "duration": "4:51"},
    {"id": "HepMcdunurA", "title": "Meghanath + Namratha Wedding Teaser", "duration": "3:24"},
    {"id": "R9B27f5GzRo", "title": "Srinivas & Rama Save The Date Teaser", "duration": "1:13"},
    {"id": "7g8RKG2IEF4", "title": "Bharath & sireesha Save The Date Teaser 📸📸", "duration": "1:01"},
    {"id": "s7y2_Dz9Mac", "title": "Sai + Ramya Pre Wedding Song", "duration": "3:26"},
    {"id": "W2BhLMdsfpc", "title": "Venkatesh + Suma Pre Wedding Song", "duration": "3:51"},
    {"id": "04jpO-lZ0Ms", "title": "Ajay  + Anusha Wedding Teaser", "duration": "4:18"},
    {"id": "_IWZrCXZQQM", "title": "Meghanath + Namratha Pre  wedding song", "duration": "3:01"},
    {"id": "C--lKa7aKz4", "title": "Meghanath + Namratha Save The Date", "duration": "0:40"},
    {"id": "aD5_oRXn7XU", "title": "Vaishnav Ram Kandukuri's Annaprasana Teaser", "duration": "4:44"},
    {"id": "NdGeO4geaqM", "title": "Venkatesh + Haritha Wedding Teaser", "duration": "3:31"},
    {"id": "-XH0ySfCrV0", "title": "Charthurvi Pre Birthday Song", "duration": "2:57"},
    {"id": "QG56NR5iyxk", "title": "Buchepalli's House Warming Cinematic Teaser", "duration": "7:17"},
    {"id": "VJlIAtcpKZI", "title": "Rajaskekar + Deepika Post wedding song", "duration": "3:41"},
    {"id": "4NF9QWl0sg0", "title": "Viyansh Birthday Song", "duration": "3:05"},
    {"id": "79CRoeAPQjs", "title": "Subbu+Priyanka Wedding Teaser", "duration": "3:32"},
    {"id": "QeDED6pA7Ps", "title": "Akhil + Mounika Engagement Teaser", "duration": "3:12"},
    {"id": "rFPKF5d9E64", "title": "Subbu+Priya Sangeeth", "duration": "3:09"},
    {"id": "uSRTxZBH1jc", "title": "Ajay Kumar + Anusha Pre Wedding Song", "duration": "3:51"},
    {"id": "5vG1iKJGVGY", "title": "UdayKiran & Sravanthi Reception Teaser", "duration": "3:39"},
    {"id": "A84OzjZQNhc", "title": "Rajasekhar + Deepika Wedding Teaser", "duration": "4:52"},
    {"id": "uoptBTlmmnI", "title": "Srikanth + Bhavya Wedding Teaser", "duration": "4:24"},
    {"id": "nyoMPN7JxN8", "title": "Vyshnavi + Sundeep Engagement Teaser", "duration": "3:25"},
    {"id": "MLVoXPA_I5Y", "title": "Ashok + Sireesha Pre Wedding Song", "duration": "4:28"},
    {"id": "wT4DmqBvoJo", "title": "Mounika Bridel Shoot [Managala snanam Highlight's] AK Photography Ongole", "duration": "2:37"},
    {"id": "SZMTiG9wwe8", "title": "Nagumomu Thaarale Song", "duration": "3:16"},
    {"id": "PvnFpC3Jk-Y", "title": "kumar Varma & Sravanthi Pre Wedding Song", "duration": "4:09"},
    {"id": "GfPYkU7PTPQ", "title": "Ramakrishna & Chandana pre wedding shoot", "duration": "1:40"},
    {"id": "tEPETza4Fj8", "title": "Kireeti & Navya Wedding Teaser", "duration": "15:12"},
    {"id": "d-Q6rSbaW0I", "title": "VISHAL/ SURYA /DHOTHI CEREMONY / AK PHOTOGRAPHY", "duration": "9:31"},
    {"id": "ExXDs7gr1Aw", "title": "RamaKrishna & SaiChandana Save The Date", "duration": "0:42"},
    {"id": "PqXlUvmifng", "title": "Eshwar+Alekya Pre Wedding Song", "duration": "3:02"},
    {"id": "hGhpWJ7YUaE", "title": "Manishankar + Khyathi Engagement Teaser", "duration": "3:48"},
    {"id": "Z2eeYxhn4U4", "title": "Subbu &  Priyanka Prewedding Promo", "duration": "1:13"},
    {"id": "Kv2at3EUQdI", "title": "#Pre Wedding song 2022 Kane kanne  Cover Song    SaiSundeep + NagaGayathri #AK_Photography", "duration": "3:28"},
    {"id": "_PvUciT_abU", "title": "Ashvin + Taruni Wedding Teaser", "duration": "10:31"},
    {"id": "rqG_IC5mWXc", "title": "Peddabbai + KEERTHI WEDDING TEASER", "duration": "6:13"},
    {"id": "Z8tXIZUdUWg", "title": "Sundeep Gayathri Engagement Teaser", "duration": "4:22"},
    {"id": "iPG--MdNnwI", "title": "VAMSI & YAMINI WEDDING  TEASER", "duration": "2:58"},
    {"id": "ZUlHGcYceYw", "title": "Taruni+Ashwin Engagement Teaser", "duration": "4:23"},
    {"id": "lPVDFWdo6-8", "title": "Venky+Sowmya Reception Teaser", "duration": "3:10"},
    {"id": "_zImf9M29Ho", "title": "SANDEEP+KEERTHI Wedding Teaser", "duration": "3:08"},
    {"id": "IE8TdNZo9qU", "title": "Manojkumar & Roja Save Tha Date", "duration": "0:34"},
    {"id": "oZMw2LtI5mw", "title": "Paddabbai+Keerthi Engagement Teaser", "duration": "3:58"},
    {"id": "IfXNHbjVVVk", "title": "##Manojkumar & Roja Pre Wedding Song", "duration": "3:18"},
    {"id": "3SICbj2YrxY", "title": "Saikiran + Sirisha Pre wedding song", "duration": "3:29"},
    {"id": "usFGjevL1u8", "title": "Bollineni Dhanasvi Birthday Teaser", "duration": "1:58"},
    {"id": "2REr_wHeU3k", "title": "Saikiran & Sireesha Save Tha Date", "duration": "0:42"},
    {"id": "c0Pat4CNOV8", "title": "Murali + Dhanasri Wedding Teaser", "duration": "7:56"},
    {"id": "7WMocnDvudw", "title": "VijaySasanka + Deepthi Wedding Teaser...", "duration": "4:25"},
    {"id": "EPINKiAAQc4", "title": "Nenu Nuvvantu  Pre wedding song", "duration": "4:20"},
    {"id": "i0zAvMMHyok", "title": "#PEDDABBAI #KEERTHI #SAVE #THE #DATE..#07/01/2021", "duration": "1:35"},
    {"id": "FhN43g2nNfo", "title": "Venkat Weds Sowmya Reception Ceremony", "duration": "1:04"},
    {"id": "lYUl7dobP9U", "title": "Vamsi + Yamini Pre Wedding Song", "duration": "3:28"},
    {"id": "8lvzh4fwYwA", "title": "VAMSI + YAMINI SAVE THE DATE", "duration": "1:18"},
    {"id": "eJ08DGttV4U", "title": "Reyansh Birthday Song", "duration": "3:39"},
    {"id": "qtRf4zu8q08", "title": "Rambabu + Vineetha Save The Date Video", "duration": "0:58"},
    {"id": "ugaqumPwsH0", "title": "#_ Rabbani & Thahasin Save The Date Video", "duration": "1:31"},
    {"id": "pnXBBGLkOak", "title": "Ammaye Chalo Antu Cover Song", "duration": "4:21"},
    {"id": "-tlvP-_xY-o", "title": "Naidu Youth Force Ganesh Festival Teaser 2019", "duration": "3:01"},
    {"id": "n-r0NfzUVrc", "title": "kalicharan+Sujatha wedding Teaser", "duration": "6:42"},
    {"id": "7qlpX1P5vVQ", "title": "Mohan & Ramya Wedding Teaser", "duration": "7:21"},
    {"id": "-rQWv_9Ze7c", "title": "Avinash+Pavani Wedding Promo", "duration": "4:57"},
    {"id": "HHVAjjb3J-k", "title": "MY DRONE SHOOT IN CHANDALURU", "duration": "5:02"},
    {"id": "qFvoViCc5yo", "title": "ANIL&SHIRISHA WEDDING PROMO", "duration": "5:41"},
    {"id": "4-UOqqzgm3A", "title": "bahubali 1 songs telugu...", "duration": "3:31"},
    {"id": "I7oRCIA84bc", "title": "BALAKRISHNA + MOUNIKA POST WEDDING SONG", "duration": "4:55"},
    {"id": "ENjVYAzYOn4", "title": "VAMSI + MOUNIKA SAVE THE DATE", "duration": "0:56"},
    {"id": "IR4anv36R-E", "title": "Sanod & Kshitija Save The Date", "duration": "0:40"},
    {"id": "1Djd6KfH56c", "title": "kalicharan+sujatha engagement pramo", "duration": "4:57"},
    {"id": "u62VWLkAUv4", "title": "Gabbarsing tralior", "duration": "0:36"},
    {"id": "qZC9W-hPTrk", "title": "wedding promo", "duration": "8:00"},
];
export const homeFilmSelections = [
    { id: 'sLrY6rr6nS4', category: 'Birthday', title: 'Avyan’s birthday', intro: 'A birthday keepsake for Avyan, told in just over two minutes.' },
    { id: 'Sc2UdPJeOQw', category: 'Wedding', title: 'Sandeep & Swetha', intro: 'Revisit Sandeep and Swetha’s wedding day through their highlights film.' },
    { id: 'e205Q3Lojqc', category: 'Pre-wedding', title: 'Manohar & Priya', intro: 'Before the ceremony, Manohar and Priya tell their story in a pre-wedding song.' },
    { id: 'QG56NR5iyxk', category: 'Housewarming', title: 'A home for the Buchepallis', intro: 'A new home marks a new chapter for the Buchepalli family.' },
    { id: 'HHVAjjb3J-k', category: 'Aerial film', title: 'Above Chandaluru', intro: 'See Chandaluru from above in this five-minute drone film.' },
    { id: 'pnXBBGLkOak', category: 'Cover song', title: 'Ammaye Chalo Antu', intro: 'A change of tempo with the studio’s filmed cover of Ammaye Chalo Antu.' },
];
export const collectionFilmSelections = [
    { id: 'puNv6UANHNc', category: 'Wedding', title: 'Manoj & Sagarika', intro: 'Manoj and Sagarika’s wedding day in a six-minute highlights film.' },
    { id: 'M9a_kpv2pAM', category: 'Engagement', title: 'Ravi Teja & Gayathri', intro: 'A short look back at the couple’s engagement celebration.' },
    { id: 'zMPT5kyGfqI', category: 'Haldi', title: 'Poorvika’s haldi', intro: 'A chapter from Poorvika’s wedding celebrations, dedicated to her haldi ceremony.' },
    { id: 'Ls8-KdJNVlM', category: 'Pre-wedding', title: 'Karthik & Sirisha', intro: 'Karthik and Sirisha share a cover song ahead of their wedding.' },
    { id: 'yy4GR4c9ZlM', category: 'Sreemantham', title: 'Mounika’s celebration', intro: 'Mounika celebrates the coming arrival of her baby in this ceremony film.' },
    { id: 'dSJ9He5fXaw', category: 'Cover song', title: 'Endayya Saami', intro: 'Aravindh and Manasvini feature in this short cover of Endayya Saami.' },
];
export interface Photo {
    image: string;
    alt: string;
}
export interface Story {
    albumCode?: string;
    slug: string;
    title: string;
    category: string;
    service: string;
    intro: string;
    photos: Photo[];
    location?: string;
    demo: boolean;
}
export const categories = ['Weddings', 'Pre-wedding', 'Portraits', 'Events'];
const celebration = { image: 'photo-1519741497674-611481863552', alt: 'Floral setting at a wedding celebration' };
const ceremony = { image: 'photo-1519225421980-715cb0215aed', alt: 'Decorated wedding reception setting' };
const couple = { image: 'photo-1523438885200-e635ba2c371e', alt: 'Details from a wedding day' };
function instagramAlbum(code: string, count: number, subject: string) {
    const photos = Array.from({length: count}, (_, index) => ({
        image: '/images/instagram/' + code + (index ? '-' + (index + 1) : '') + '.jpg',
        alt: subject + ', photograph ' + (index + 1)
    }));
    return { albumCode: code, photos };
}
function archiveAlbum(code: string, count: number, subject: string) {
    const photos = Array.from({length: count}, (_, i) => ({
        image: '/images/instagram-albums/' + code + '-' + (i + 1) + '.jpg',
        alt: subject + ', photograph ' + (i + 1)
    }));
    return { albumCode: code, photos };
}
export const homeStories: Story[] = [
    { slug: 'temple-at-dusk', title: 'Temple at dusk', category: 'Portraits', service: 'Portrait session', intro: 'A temple tower rises behind a figure in pale blue as the sunlight fades.', ...archiveAlbum('DXiZXr6gc5n', 4, 'Temple at dusk'), demo: false },
    { slug: 'silk-and-emerald', title: 'Silk and emerald', category: 'Portraits', service: 'Portrait session', intro: 'Bright silk and expressive hand gestures stand out against a green backdrop.', ...archiveAlbum('DXPXB4Bgb9l', 4, 'Silk and emerald'), demo: false },
    { slug: 'the-haldi', title: 'The haldi', category: 'Weddings', service: 'Wedding photography', intro: 'Yellow petals and splashes of water fill the frame in this ten-photograph celebration.', ...instagramAlbum('DdYyJYmAeCb', 10, 'Haldi celebration'), demo: false },
    { slug: 'beneath-the-canopy', title: 'Beneath the canopy', category: 'Portraits', service: 'Portrait session', intro: 'A vivid pink dress catches the last light beneath a spreading tree.', ...archiveAlbum('Dc04pIIAW_z', 8, 'Beneath the canopy'), demo: false },
    { slug: 'the-lit-pavilion', title: 'The lit pavilion', category: 'Weddings', service: 'Wedding photography', intro: 'Garlands frame the entrance as the wedding pavilion lights up against the night sky.', ...archiveAlbum('DaskAQCAVmI', 8, 'The lit pavilion'), demo: false },
    { slug: 'under-a-blue-sky', title: 'Under a blue sky', category: 'Pre-wedding', service: 'Couple shoot', intro: 'Two figures share a quiet corner of the skyline in this three-frame portrait session.', ...archiveAlbum('DaDObGXAVpc', 3, 'Under a blue sky'), demo: false },
];
export const portfolioStories: Story[] = [
    { slug: 'in-golden-light', title: 'In golden light', category: 'Weddings', service: 'Wedding photography', intro: 'A couple in coral and ivory framed by flowers and gold.', ...archiveAlbum('DZXjWuhAjfu', 8, 'In golden light'), demo: false },
    { slug: 'crimson-and-gold', title: 'Crimson and gold', category: 'Portraits', service: 'Portrait session', intro: 'A deep red curtain and gilded sculpture set the scene for a portrait of two.', ...archiveAlbum('DZH7HL-ARbA', 3, 'Crimson and gold'), demo: false },
    { slug: 'among-the-garlands', title: 'Among the garlands', category: 'Portraits', service: 'Portrait session', intro: 'Flower garlands and brass lamps surround a seated portrait.', ...archiveAlbum('DYZdeMJgbp_', 6, 'Among the garlands'), demo: false },
    { slug: 'a-bridal-muse', title: 'A bridal muse', category: 'Portraits', service: 'Portrait session', intro: 'A bridal portrait in red opens this seven-frame study of colour, light and stillness.', ...instagramAlbum('De9T2YsDgpw', 7, 'Bridal portrait collection'), demo: false },
    { slug: 'tide-of-love', title: 'Tide of love', category: 'Pre-wedding', service: 'Couple shoot', intro: 'A couple in black and white, an open sky and room to move. Explore the session in eight photographs.', ...instagramAlbum('DeHdESWgbfc', 8, 'Couple portrait collection'), demo: false },
    { slug: 'a-quiet-embrace', title: 'A quiet embrace', category: 'Weddings', service: 'Wedding photography', intro: 'A close portrait catches a quiet moment between two people in warm red silk.', ...archiveAlbum('DXJPIPoAWQ6', 6, 'A quiet embrace'), demo: false },
];
export const stories: Story[] = [
    ...homeStories,
    ...portfolioStories,
    { slug: 'the-wedding-table', title: 'The wedding table', category: 'Weddings', service: 'Wedding photography', intro: 'A study of flowers, light and the small details of a celebration.', photos: [ceremony, celebration, couple], demo: true },
    { slug: 'in-bloom', title: 'In bloom', category: 'Weddings', service: 'Wedding photography', intro: 'Floral details from a celebration.', photos: [celebration, ceremony], demo: true },
    { slug: 'before-the-ceremony', title: 'Before the ceremony', category: 'Pre-wedding', service: 'Couple shoot', intro: 'A quiet sequence before the festivities begin.', photos: [couple, celebration], demo: true }
];
export const published = stories.filter(s => categories.includes(s.category) && s.photos.length);
export function photo(id: string, width: number) { return id.startsWith('photo-') ? 'https://images.unsplash.com/' + id + '?auto=format&fit=max&w=' + width + '&q=83' : id; }
export function whatsapp(message: string) { return /^[1-9]\d{6,14}$/.test(studio.whatsapp) ? 'https://wa.me/' + studio.whatsapp + '?text=' + encodeURIComponent(message) : ''; }