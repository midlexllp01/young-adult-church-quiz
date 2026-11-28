/**
 * DLSO BENIN REGION — "YOUNG ADULT CHURCH QUIZ"
 * Christian Bible Quiz & Wheel Game Show Engine
 */

const STORAGE_KEY = 'dlso_benin_young_adult_church_quiz_v1';
const ADMIN_ACCESS_PASSWORD = 'JOSHUA';
let adminAccessGranted = false;
let pendingAdminTab = 'tabQuestions';
let wheelAnimationFrameId = null;

function cloneData(value) {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

// 20 Multiple Choice Bible Quiz Questions for Young Adult Church Quiz
const DEFAULT_QUESTIONS = [
  {
    "id": "q1",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which left-handed Benjamite judge assassinated Eglon, the obese king of Moab, using a double-edged dagger concealed on his right thigh?",
    "options": [
      "Shamgar",
      "Ehud",
      "Othniel",
      "Abimelech"
    ],
    "correctIndex": 1,
    "answer": "Ehud",
    "reference": "Judges 3:15–22 — \"Ehud son of Gera, the Benjamite, who was left-handed... made a double-edged sword... and strapped it to his right thigh under his clothing.\"",
    "answered": false
  },
  {
    "id": "q2",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In the Book of Genesis, who was the father of Methuselah and walked faithfully with God before being \"taken away\" without experiencing physical death?",
    "options": [
      "Lamech",
      "Mahalalel",
      "Enoch",
      "Jared"
    ],
    "correctIndex": 2,
    "answer": "Enoch",
    "reference": "Genesis 5:21–24 — \"Enoch walked faithfully with God; then he was no more, because God took him away.\"",
    "answered": false
  },
  {
    "id": "q3",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which king of Judah was struck with leprosy until the day of his death after arrogantly entering the Temple of the Lord to burn incense on the altar?",
    "options": [
      "Manasseh",
      "Jehoshaphat",
      "Uzziah (Azariah)",
      "Hezekiah"
    ],
    "correctIndex": 2,
    "answer": "Uzziah (Azariah)",
    "reference": "2 Chronicles 26:16–21 — \"King Uzziah had leprosy until the day he died.\"",
    "answered": false
  },
  {
    "id": "q4",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "What were the names of Aaron's two eldest sons who were consumed by fire from the presence of the Lord for offering \"unauthorized\" (or \"strange\") fire before Him?",
    "options": [
      "Eleazar and Ithamar",
      "Hophni and Phinehas",
      "Nadab and Abihu",
      "Korah and Dathan"
    ],
    "correctIndex": 2,
    "answer": "Nadab and Abihu",
    "reference": "Leviticus 10:1–2 — \"Aaron’s sons Nadab and Abihu took their censers, put fire in them and added incense; and they offered unauthorized fire before the Lord...\"",
    "answered": false
  },
  {
    "id": "q5",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which prophet was instructed by God to lie on his left side for 390 days and his right side for 40 days to symbolically bear the iniquity of the houses of Israel and Judah?",
    "options": [
      "Jeremiah",
      "Hosea",
      "Ezekiel",
      "Amos"
    ],
    "correctIndex": 2,
    "answer": "Ezekiel",
    "reference": "Ezekiel 4:4–6 — \"Then lie on your left side and put the sin of the people of Israel upon yourself... After you have finished this, lie down again, this time on your right side, and bear the sin of the people of Judah. I have assigned you 40 days, a day for each year.\"",
    "answered": false
  },
  {
    "id": "q6",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In the Book of Job, which of Job's three primary friends was a \"Temanite\" and spoke first in each of the three cycles of dialogue?",
    "options": [
      "Eliphaz",
      "Bildad",
      "Zophar",
      "Elihu"
    ],
    "correctIndex": 0,
    "answer": "Eliphaz",
    "reference": "Job 4:1 — \"Then Eliphaz the Temanite replied...\"",
    "answered": false
  },
  {
    "id": "q7",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Who was the husband of Bathsheba—listed among David's elite \"Thirty\" mighty men—whose loyalty prevented him from going home to his wife while the Ark was in tents?",
    "options": [
      "Abishai",
      "Benaiah",
      "Uriah the Hittite",
      "Ittai the Gittite"
    ],
    "correctIndex": 2,
    "answer": "Uriah the Hittite",
    "reference": "2 Samuel 11:11; 23:39 — \"The ark and Israel and Judah are staying in tents... How could I go to my house to eat and drink and make love to my wife?\"",
    "answered": false
  },
  {
    "id": "q8",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which Persian king issued the decree allowing exiled Jews to return to Jerusalem and rebuild the Temple, fulfilling Isaiah's prophecy naming him over a century in advance?",
    "options": [
      "Artaxerxes I",
      "Darius I (the Great)",
      "Cyrus the Great",
      "Xerxes I (Ahasuerus)"
    ],
    "correctIndex": 2,
    "answer": "Cyrus the Great",
    "reference": "Ezra 1:1–2; Isaiah 45:1 — \"In the first year of Cyrus king of Persia, in order to fulfill the word of the Lord spoken by Jeremiah, the Lord moved the heart of Cyrus king of Persia to make a proclamation...\"",
    "answered": false
  },
  {
    "id": "q9",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which minor prophet consists of only a single chapter of 21 verses, pronouncing judgment on the nation of Edom for gloating over Jerusalem's destruction?",
    "options": [
      "Obadiah",
      "Nahum",
      "Haggai",
      "Zephaniah"
    ],
    "correctIndex": 0,
    "answer": "Obadiah",
    "reference": "Obadiah 1:1–21 — \"The vision of Obadiah. This is what the Sovereign Lord says about Edom...\"",
    "answered": false
  },
  {
    "id": "q10",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "According to Luke 3:1, who was the Roman tetrarch governing Galilee at the time John the Baptist began his public ministry?",
    "options": [
      "Herod Archelaus",
      "Herod Antipas",
      "Herod Philip II",
      "Herod Agrippa I"
    ],
    "correctIndex": 1,
    "answer": "Herod Antipas",
    "reference": "Luke 3:1 — \"...when Pontius Pilate was governor of Judea, Herod tetrarch of Galilee...\"",
    "answered": false
  },
  {
    "id": "q11",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Acts 18, which married couple of Jewish tentmakers met Paul in Corinth after being expelled from Rome by Emperor Claudius, and later instructed Apollos more accurately?",
    "options": [
      "Ananias and Sapphira",
      "Andronicus and Junia",
      "Priscilla and Aquila",
      "Philemon and Apphia"
    ],
    "correctIndex": 2,
    "answer": "Priscilla and Aquila",
    "reference": "Acts 18:2–3, 26 — \"There he met a Jew named Aquila, a native of Pontus, who had recently come from Italy with his wife Priscilla, because Claudius had ordered all Jews to leave Rome.\"",
    "answered": false
  },
  {
    "id": "q12",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In which epistle does Paul present the \"Kenosis\" hymn, describing Christ emptying Himself and taking the form of a servant?",
    "options": [
      "Colossians",
      "Philippians",
      "Ephesians",
      "1 Timothy"
    ],
    "correctIndex": 1,
    "answer": "Philippians",
    "reference": "Philippians 2:6–8 — \"Who, being in very nature God... made himself nothing by taking the very nature of a servant...\"",
    "answered": false
  },
  {
    "id": "q13",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which short New Testament letter explicitly quotes from the apocryphal Jewish text 1 Enoch and references a dispute between the Archangel Michael and the devil over Moses' body?",
    "options": [
      "2 Peter",
      "Jude",
      "3 John",
      "James"
    ],
    "correctIndex": 1,
    "answer": "Jude",
    "reference": "Jude 1:9, 14–15 — \"But even the archangel Michael, when he was disputing with the devil about the body of Moses... Enoch, the seventh from Adam, prophesied about them: 'See, the Lord is coming with thousands upon thousands of his holy ones...'\"",
    "answered": false
  },
  {
    "id": "q14",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "To which island did Paul leave Titus behind to \"put in order what was left unfinished and appoint elders in every town\"?",
    "options": [
      "Cyprus",
      "Malta",
      "Crete",
      "Patmos"
    ],
    "correctIndex": 2,
    "answer": "Crete",
    "reference": "Titus 1:5 — \"The reason I left you in Crete was that you might put in order what was left unfinished and appoint elders in every town, as I directed you.\"",
    "answered": false
  },
  {
    "id": "q15",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "What was the Aramaic name of the stone pavement (Greek: Lithostrōtos) where Pontius Pilate sat on the judge's seat before handing Jesus over to be crucified?",
    "options": [
      "Golgotha",
      "Gabbatha",
      "Bethesda",
      "Gethsemane"
    ],
    "correctIndex": 1,
    "answer": "Gabbatha",
    "reference": "John 19:13 — \"When Pilate heard this, he brought Jesus out and sat down on the judge’s seat at a place known as the Stone Pavement (which in Aramaic is Gabbatha).\"",
    "answered": false
  },
  {
    "id": "q16",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "According to the Book of Hebrews, Jesus is declared a high priest forever in the order of which mysterious Old Testament priest-king of Salem?",
    "options": [
      "Melchizedek",
      "Jethro (Reuel)",
      "Zadok",
      "Abiathar"
    ],
    "correctIndex": 0,
    "answer": "Melchizedek",
    "reference": "Hebrews 7:1–3; Psalm 110:4 — \"This Melchizedek was king of Salem and priest of God Most High... Without father or mother, without genealogy...\"",
    "answered": false
  },
  {
    "id": "q17",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Revelation 6, what color is the fourth horse, whose rider is named Death and is followed closely by Hades?",
    "options": [
      "Red (fiery red)",
      "Black",
      "Pale (yellowish-green/ashen)",
      "White"
    ],
    "correctIndex": 2,
    "answer": "Pale (yellowish-green/ashen)",
    "reference": "Revelation 6:8 — \"I looked, and there before me was a pale horse! Its rider was named Death, and Hades was following close behind him.\"",
    "answered": false
  },
  {
    "id": "q18",
    "type": "mcq",
    "category": "Biblical History",
    "points": 10,
    "timer": 30,
    "prompt": "What is the name of the ancient Greek translation of the Hebrew Scriptures produced in Alexandria, Egypt, beginning in the 3rd century BC?",
    "options": [
      "The Peshitta",
      "The Vulgate",
      "The Septuagint (LXX)",
      "The Targums"
    ],
    "correctIndex": 2,
    "answer": "The Septuagint (LXX)",
    "reference": "Historical Biblical Background — Translated c. 3rd–2nd century BC in Alexandria; frequently quoted by New Testament writers (e.g., Hebrews 10:5 quoting Psalm 40:6 LXX).",
    "answered": false
  },
  {
    "id": "q19",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Who was the amanuensis (scribe) who physically wrote down Paul's Letter to the Romans and inserted his own greeting in chapter 16?",
    "options": [
      "Tychicus",
      "Tertius",
      "Epaphroditus",
      "Onesiphorus"
    ],
    "correctIndex": 1,
    "answer": "Tertius",
    "reference": "Romans 16:22 — \"I, Tertius, who wrote down this letter, greet you in the Lord.\"",
    "answered": false
  },
  {
    "id": "q20",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Genesis 15, when God formalized His unconditional covenant with Abram, what two visible symbols of God's presence passed between the halved animal carcasses?",
    "options": [
      "A pillar of cloud and a pillar of fire",
      "A rainbow and a rushing wind",
      "A smoking firepot (oven) and a blazing torch",
      "A burning bush and a gleaming sword"
    ],
    "correctIndex": 2,
    "answer": "A smoking firepot (oven) and a blazing torch",
    "reference": "Genesis 15:17 — \"When the sun had set and darkness had fallen, a smoking firepot with a blazing torch appeared and passed between the pieces.\"",
    "answered": false
  },
  {
    "id": "q21",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In the Book of Exodus, who were the two master craftsmen filled with the Spirit of God in wisdom and skill to design and construct the Tabernacle and its sacred furnishings?",
    "options": [
      "Bezalel and Oholiab",
      "Hur and Joshua",
      "Eldad and Medad",
      "Caleb and Nahshon"
    ],
    "correctIndex": 0,
    "answer": "Bezalel and Oholiab",
    "reference": "Exodus 31:2–6; 35:30–35 — \"See, I have chosen Bezalel son of Uri... and I have appointed Oholiab son of Ahisamach, of the tribe of Dan, to help him.\"",
    "answered": false
  },
  {
    "id": "q22",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Acts 20, which young man in Troas fell from a third-story window after sinking into a deep sleep while Paul preached past midnight, and was miraculously restored to life?",
    "options": [
      "Trophimus",
      "Eutychus",
      "Sosthenes",
      "Jason"
    ],
    "correctIndex": 1,
    "answer": "Eutychus",
    "reference": "Acts 20:9–12 — \"Seated in a window was a young man named Eutychus, who was sinking into a deep sleep as Paul talked on and on. When he was sound asleep, he fell to the ground from the third story and was picked up dead.\"",
    "answered": false
  },
  {
    "id": "q23",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which king of Moab hired the diviner Balaam son of Beor to pronounce a curse on the Israelites as they camped in the plains of Moab?",
    "options": [
      "Sihon",
      "Og",
      "Balak",
      "Agag"
    ],
    "correctIndex": 2,
    "answer": "Balak",
    "reference": "Numbers 22:2–6 — \"Balak son of Zippor, who was king of Moab at that time, sent messengers to summon Balaam son of Beor...\"",
    "answered": false
  },
  {
    "id": "q24",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which tax collector called by Jesus while sitting at his tax booth in Capernaum is also identified in the Gospels of Mark and Luke as \"Levi son of Alphaeus\"?",
    "options": [
      "Zacchaeus",
      "Matthew",
      "Bartholomew",
      "Thaddaeus"
    ],
    "correctIndex": 1,
    "answer": "Matthew",
    "reference": "Matthew 9:9; Mark 2:14 — \"As Jesus went on from there, he saw a man named Matthew sitting at the tax collector’s booth. 'Follow me,' he told him, and Matthew got up and followed him.\"",
    "answered": false
  },
  {
    "id": "q25",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In 1 Samuel 21, at which Philistine city did David pretend to be insane—making marks on the doors of the gate and letting saliva run down his beard—out of fear of King Achish?",
    "options": [
      "Ashkelon",
      "Ekron",
      "Gath",
      "Ashdod"
    ],
    "correctIndex": 2,
    "answer": "Gath",
    "reference": "1 Samuel 21:10–13 — \"So he pretended to be insane in their presence; and while he was in their hands he acted like a madman, making marks on the doors of the gate and letting saliva run down his beard.\"",
    "answered": false
  },
  {
    "id": "q26",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Which of the seven churches in Revelation 2–3 was commended for its love and service but rebuked for tolerating \"that woman Jezebel, who calls herself a prophet\"?",
    "options": [
      "Smyrna",
      "Thyatira",
      "Philadelphia",
      "Sardis"
    ],
    "correctIndex": 1,
    "answer": "Thyatira",
    "reference": "Revelation 2:18–20 — \"To the angel of the church in Thyatira write... Nevertheless, I have this against you: You tolerate that woman Jezebel, who calls herself a prophet.\"",
    "answered": false
  },
  {
    "id": "q27",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In the Book of Ruth, what name did Naomi ask the women of Bethlehem to call her upon returning from Moab because \"the Almighty has made my life very bitter\"?",
    "options": [
      "Orpah",
      "Mara",
      "Peninnah",
      "Keziah"
    ],
    "correctIndex": 1,
    "answer": "Mara",
    "reference": "Ruth 1:20 — \"'Don’t call me Naomi,' she told them. 'Call me Mara, because the Almighty has made my life very bitter.'\"",
    "answered": false
  },
  {
    "id": "q28",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "Who was the runaway servant of Philemon on whose behalf Paul wrote a New Testament letter, appealing that he be welcomed back \"no longer as a slave, but better than a slave, as a dear brother\"?",
    "options": [
      "Epaphras",
      "Onesimus",
      "Archippus",
      "Demas"
    ],
    "correctIndex": 1,
    "answer": "Onesimus",
    "reference": "Philemon 1:10–16 — \"I appeal to you for my son Onesimus, who became my son while I was in chains... no longer as a slave, but better than a slave, as a dear brother.\"",
    "answered": false
  },
  {
    "id": "q29",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In 2 Kings 5, which commander of the army of the king of Aram (Syria) was cured of leprosy after dipping himself seven times in the Jordan River at the instruction of the prophet Elisha?",
    "options": [
      "Hazael",
      "Ben-Hadad",
      "Naaman",
      "Rabshakeh"
    ],
    "correctIndex": 2,
    "answer": "Naaman",
    "reference": "2 Kings 5:1, 14 — \"So he went down and dipped himself in the Jordan seven times, as the man of God had told him, and his flesh was restored and became clean like that of a young boy.\"",
    "answered": false
  },
  {
    "id": "q30",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Acts 28, after surviving a shipwreck on the island of Malta, what venomous creature fastened itself onto Paul's hand as he placed brushwood on the fire, yet caused him no harm?",
    "options": [
      "A scorpion",
      "A viper",
      "A horned centipede",
      "A black widow spider"
    ],
    "correctIndex": 1,
    "answer": "A viper",
    "reference": "Acts 28:3–6 — \"Paul gathered a pile of brushwood and, as he put it on the fire, a viper, driven out by the heat, fastened itself on his hand.\"",
    "answered": false
  },
  {
    "id": "q31",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "According to Proverbs 30:1 and 31:1, which two named sages—besides Solomon—contributed the inspired sayings and royal oracles that conclude the Book of Proverbs?",
    "options": [
      "Agur and King Lemuel",
      "Ethan and Heman",
      "Asaph and Jeduthun",
      "Baruch and Seraiah"
    ],
    "correctIndex": 0,
    "answer": "Agur and King Lemuel",
    "reference": "Proverbs 30:1; 31:1 — \"The sayings of Agur son of Jakeh—an inspired utterance... The sayings of King Lemuel—an inspired utterance his mother taught him.\"",
    "answered": false
  },
  {
    "id": "q32",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In John 19:39, which member of the Jewish Ruling Council who had earlier visited Jesus at night brought about seventy-five pounds of myrrh and aloes to assist Joseph of Arimathea in burying Jesus?",
    "options": [
      "Gamaliel",
      "Nicodemus",
      "Simon the Pharisee",
      "Jairus"
    ],
    "correctIndex": 1,
    "answer": "Nicodemus",
    "reference": "John 19:39–40 — \"He was accompanied by Nicodemus, the man who earlier had visited Jesus at night. Nicodemus brought a mixture of myrrh and aloes, about seventy-five pounds.\"",
    "answered": false
  },
  {
    "id": "q33",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Joshua 7, who brought defeat on Israel at Ai by secretly taking a beautiful Babylonian robe, two hundred shekels of silver, and a bar of gold from the devoted plunder of Jericho?",
    "options": [
      "Zelophehad",
      "Achan",
      "Zimri",
      "Carmi"
    ],
    "correctIndex": 1,
    "answer": "Achan",
    "reference": "Joshua 7:1, 20–21 — \"Achan replied, 'It is true! I have sinned against the Lord, the God of Israel... When I saw in the plunder a beautiful robe from Babylonia, two hundred shekels of silver and a bar of gold weighing fifty shekels, I coveted them and took them.'\"",
    "answered": false
  },
  {
    "id": "q34",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In 2 Timothy 1:5, what were the names of Timothy's grandmother and mother, whom Paul commends for the \"sincere faith\" that first lived in them?",
    "options": [
      "Elizabeth and Mary",
      "Lois and Eunice",
      "Euodia and Syntyche",
      "Tryphena and Tryphosa"
    ],
    "correctIndex": 1,
    "answer": "Lois and Eunice",
    "reference": "2 Timothy 1:5 — \"I am reminded of your sincere faith, which first lived in your grandmother Lois and in your mother Eunice and, I am persuaded, now lives in you also.\"",
    "answered": false
  },
  {
    "id": "q35",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Jonah 1:3, to which distant port city did the prophet Jonah board a ship at Joppa in his attempt to flee from the Lord instead of preaching to Nineveh?",
    "options": [
      "Tyre",
      "Tarshish",
      "Sidon",
      "Cyrene"
    ],
    "correctIndex": 1,
    "answer": "Tarshish",
    "reference": "Jonah 1:3 — \"But Jonah ran away from the Lord and headed for Tarshish. He went down to Joppa, where he found a ship bound for that port.\"",
    "answered": false
  },
  {
    "id": "q36",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Mark 10:46, what was the name of the blind beggar (the son of Timaeus) sitting by the roadside outside Jericho who cried out, \"Jesus, Son of David, have mercy on me!\" and received his sight?",
    "options": [
      "Bartimaeus",
      "Aeneas",
      "Simon of Cyrene",
      "Malchus"
    ],
    "correctIndex": 0,
    "answer": "Bartimaeus",
    "reference": "Mark 10:46–52 — \"...a blind man, Bartimaeus (which means 'son of Timaeus'), was sitting by the roadside begging.\"",
    "answered": false
  },
  {
    "id": "q37",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "According to Esther 2:7, by what Hebrew name (meaning \"myrtle\") was Queen Esther originally known when she was raised by her cousin Mordecai in Susa?",
    "options": [
      "Vashti",
      "Hadassah",
      "Zeresh",
      "Abishag"
    ],
    "correctIndex": 1,
    "answer": "Hadassah",
    "reference": "Esther 2:7 — \"Mordecai had a cousin named Hadassah, whom he had brought up because she had neither father nor mother. This young woman, who was also known as Esther, had a lovely figure and was beautiful.\"",
    "answered": false
  },
  {
    "id": "q38",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Acts 18:24, which eloquent Jewish believer from Alexandria is described as \"a learned man, with a thorough knowledge of the Scriptures\" who powerfully refuted opponents in public debate?",
    "options": [
      "Barnabas",
      "Apollos",
      "Silas (Silvanus)",
      "Agabus"
    ],
    "correctIndex": 1,
    "answer": "Apollos",
    "reference": "Acts 18:24–28 — \"Meanwhile a Jew named Apollos, a native of Alexandria, came to Ephesus. He was a learned man, with a thorough knowledge of the Scriptures.\"",
    "answered": false
  },
  {
    "id": "q39",
    "type": "mcq",
    "category": "Old Testament",
    "points": 10,
    "timer": 30,
    "prompt": "According to Nehemiah 1:11, what trusted high-ranking position did Nehemiah hold in the citadel of Susa under the Persian King Artaxerxes before leaving to rebuild Jerusalem's walls?",
    "options": [
      "Chief Scribe",
      "Royal Cupbearer",
      "Captain of the Guard",
      "Royal Treasurer"
    ],
    "correctIndex": 1,
    "answer": "Royal Cupbearer",
    "reference": "Nehemiah 1:11; 2:1 — \"I was cupbearer to the king. In the month of Nisan in the twentieth year of King Artaxerxes, when wine was brought for him, I took the wine and gave it to the king.\"",
    "answered": false
  },
  {
    "id": "q40",
    "type": "mcq",
    "category": "New Testament",
    "points": 10,
    "timer": 30,
    "prompt": "In Acts 17:22–23, before which famous Athenian council and hill did Paul proclaim the Creator God after referencing their altar inscribed \"TO AN UNKNOWN GOD\"?",
    "options": [
      "The Sanhedrin",
      "The Areopagus (Mars' Hill)",
      "The Forum of Appius",
      "The Theater of Ephesus"
    ],
    "correctIndex": 1,
    "answer": "The Areopagus (Mars' Hill)",
    "reference": "Acts 17:22–23 — \"Paul then stood up in the meeting of the Areopagus and said: 'People of Athens! I see that in every way you are very religious. For as I walked around and looked carefully at your objects of worship, I even found an altar with this inscription: TO AN UNKNOWN GOD.'\"",
    "answered": false
  }
];

const DEFAULT_CONTENDERS = [
  { id: 'c1', name: 'Radiance', group: 'Group Representative • Radiance', score: 0, answeredCount: 0, color: '#f59e0b' },
  { id: 'c2', name: 'Diamond', group: 'Group Representative • Diamond', score: 0, answeredCount: 0, color: '#38bdf8' },
  { id: 'c3', name: 'Ruby', group: 'Group Representative • Ruby', score: 0, answeredCount: 0, color: '#e61919' },
  { id: 'c4', name: 'Pearl', group: 'Group Representative • Pearl', score: 0, answeredCount: 0, color: '#a855f7' },
  { id: 'c5', name: 'Sapphire', group: 'Group Representative • Sapphire', score: 0, answeredCount: 0, color: '#2563eb' },
  { id: 'c6', name: 'Emerald', group: 'Group Representative • Emerald', score: 0, answeredCount: 0, color: '#10b981' }
];

const DEFAULT_SETTINGS = {
  orgName: 'CHRISTIAN BIBLE QUIZ',
  gameTitle: 'BIBLE QUIZ STAR SEARCH 66',
  gameSubtitle: 'Christian Bible Quiz & Wheel Game Show',
  customLogoDataUrl: '',
  removeAnsweredFromWheel: true,
  includeSpecialWedges: true,
  autoStartTimer: true,
  spinDuration: 5,
  soundEnabled: true,
  sortContendersByScore: false,
  supabaseUrl: 'https://iyraeklycbsestmpoajf.supabase.co',
  supabaseAnonKey: ''
};

const LEGACY_DEFAULT_SUBTITLE = '50-Question Book of Daniel Quiz & Wheel Challenge';
const LEGACY_DANIEL_SUBTITLE = '20 Youth Discussion Questions from the Book of Daniel';
const LEGACY_GAME_TITLE = 'DANIEL ON THE WHEELS';
const LEGACY_YOUNG_ADULT_TITLE = 'YOUNG ADULT CHURCH QUIZ';
const LEGACY_ORG_NAME = 'DLSO BENIN REGION';
const LEGACY_FIRST_QUESTION_PROMPT = 'In the third year of the reign of which king of Judah did Nebuchadnezzar king of Babylon come unto Jerusalem and besiege it?';
const LEGACY_DANIEL_DISCUSSION_FIRST_PROMPT = "Daniel 1:8: Daniel purposed in his heart not to defile himself with the king's delicacies. What does Daniel's decision teach young people about conviction, self-discipline and refusing to compromise their values in a society that celebrates ungodliness?";
const DEFAULT_QUESTION_SUBTITLE = 'Christian Bible Quiz & Wheel Game Show';

function isLegacyContendersList(contenders) {
  const legacyNames = ['Daniel House', 'Hananiah House', 'Mishael House', 'Azariah House'];
  return Array.isArray(contenders) &&
    contenders.length === 4 &&
    contenders.every((c, idx) => c && c.name === legacyNames[idx]);
}

function upgradeLegacyBrandingAndContenders() {
  let changed = false;
  if (isLegacyContendersList(state.contenders)) {
    state.contenders = cloneData(DEFAULT_CONTENDERS);
    state.activeContenderId = state.contenders[0]?.id || null;
    changed = true;
  }
  if (!state.settings.orgName || state.settings.orgName === LEGACY_ORG_NAME) {
    state.settings.orgName = DEFAULT_SETTINGS.orgName;
    changed = true;
  }
  if (
    !state.settings.gameTitle ||
    state.settings.gameTitle === LEGACY_GAME_TITLE ||
    state.settings.gameTitle === LEGACY_YOUNG_ADULT_TITLE
  ) {
    state.settings.gameTitle = DEFAULT_SETTINGS.gameTitle;
    changed = true;
  }
  if (
    !state.settings.gameSubtitle ||
    state.settings.gameSubtitle === LEGACY_DEFAULT_SUBTITLE ||
    state.settings.gameSubtitle === LEGACY_DANIEL_SUBTITLE
  ) {
    state.settings.gameSubtitle = DEFAULT_QUESTION_SUBTITLE;
    changed = true;
  }
  if (
    !state.settings.supabaseUrl ||
    state.settings.supabaseUrl.includes('mrubxczyfxhgfvkpzaxq')
  ) {
    state.settings.supabaseUrl = DEFAULT_SETTINGS.supabaseUrl;
    changed = true;
  }
  return changed;
}

function isLegacyDefaultQuestionBank(questions) {
  if (!Array.isArray(questions) || questions.length === 0) return false;
  const firstPrompt = questions[0]?.prompt || '';
  return (
    (questions.length === 50 && questions[0]?.id === 'q1' && firstPrompt === LEGACY_FIRST_QUESTION_PROMPT) ||
    (questions.length === 20 && questions[0]?.id === 'q1' && firstPrompt === LEGACY_DANIEL_DISCUSSION_FIRST_PROMPT) ||
    (questions.length === 20 && questions[0]?.id === 'q1' && firstPrompt === DEFAULT_QUESTIONS[0].prompt)
  );
}

function replaceLegacyDefaultQuestionBank() {
  if (!isLegacyDefaultQuestionBank(state.questions)) return false;
  state.questions = cloneData(DEFAULT_QUESTIONS);
  if (state.settings.gameSubtitle === LEGACY_DEFAULT_SUBTITLE) {
    state.settings.gameSubtitle = DEFAULT_QUESTION_SUBTITLE;
  }
  return true;
}

function upgradeDefaultDiscussionAnswers(questions) {
  if (!Array.isArray(questions) || questions.length !== DEFAULT_QUESTIONS.length) return false;
  const defaultsById = new Map(DEFAULT_QUESTIONS.map((question) => [question.id, question]));
  const ids = new Set(questions.map((question) => question?.id));
  const matchesDefaultPrompts = ids.size === DEFAULT_QUESTIONS.length && questions.every((question) =>
    question && defaultsById.get(question.id)?.prompt === question.prompt
  );
  if (!matchesDefaultPrompts) return false;

  let changed = false;
  questions.forEach((question) => {
    const suggestedAnswer = defaultsById.get(question.id).answer;
    if (question.answer !== suggestedAnswer) {
      question.answer = suggestedAnswer;
      changed = true;
    }
  });
  return changed;
}

// Wheel Color Palette (DLSO Royal Theme — 6 rich alternating colors)
const SLICE_PALETTE = [
  { bg: '#c81414', text: '#ffffff', accent: '#fde047' }, // DLSO Crimson
  { bg: '#1b0f3e', text: '#ffffff', accent: '#fbbf24' }, // Royal Indigo
  { bg: '#d97706', text: '#090418', accent: '#ffffff' }, // Championship Gold
  { bg: '#0f766e', text: '#ffffff', accent: '#a7f3d0' }, // Emerald Teal
  { bg: '#5b21b6', text: '#ffffff', accent: '#ddd6fe' }, // Deep Purple
  { bg: '#0369a1', text: '#ffffff', accent: '#bae6fd' }  // Broadcast Sapphire
];

// ==========================================
// WEB AUDIO SYNTHESIZER (Zero External MP3s)
// ==========================================
class SoundEngine {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTick() {
    if (!state.settings.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.028);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  playQuestionLand() {
    if (!state.settings.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    });
  }

  playCorrect() {
    if (!state.settings.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const notes = [587.33, 739.99, 880, 1174.66]; // D5 major arpeggio
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.09;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    });
  }

  playWrong() {
    if (!state.settings.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const tones = [220, 185];
    tones.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.18;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    });
  }

  playTimerBeep(urgent = false) {
    if (!state.settings.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(urgent ? 880 : 660, now);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playFanfare() {
    if (!state.settings.soundEnabled) return;
    this.init();
    if (!this.ctx) return;
    const melody = [
      { f: 523.25, t: 0, d: 0.14 },
      { f: 523.25, t: 0.15, d: 0.14 },
      { f: 523.25, t: 0.30, d: 0.14 },
      { f: 659.25, t: 0.45, d: 0.35 },
      { f: 587.33, t: 0.82, d: 0.25 },
      { f: 659.25, t: 1.10, d: 0.25 },
      { f: 783.99, t: 1.38, d: 0.65 }
    ];
    melody.forEach((n) => {
      const now = this.ctx.currentTime + n.t;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.d);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + n.d + 0.02);
    });
  }
}

const sound = new SoundEngine();

// ==========================================
// APPLICATION STATE
// ==========================================
let state = {
  questions: [],
  contenders: [],
  settings: { ...DEFAULT_SETTINGS },
  activeContenderId: null,
  activeQuestionId: null,
  selectedMcqIndex: null,
  isAnswerRevealed: false,
  activeMultiplier: 1,
  categoryFilter: 'ALL',
  typeFilter: 'ALL',
  wheelAngle: 0,
  isSpinning: false,
  timerSecondsLeft: 30,
  timerTotalSeconds: 30,
  timerRunning: false,
  timerIntervalId: null
};

function setCloudBadge(text, color = '#34d399') {
  const badge = document.getElementById('cloudSyncStatusPill');
  if (!badge) return;
  badge.textContent = text;
  badge.style.borderColor = color;
  badge.style.color = color;
}

// Load state from localStorage first, then sync from Supabase PostgreSQL (/api/state)
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.questions = Array.isArray(parsed.questions) && parsed.questions.length
        ? parsed.questions
        : cloneData(DEFAULT_QUESTIONS);
      state.contenders = Array.isArray(parsed.contenders) && parsed.contenders.length
        ? parsed.contenders
        : cloneData(DEFAULT_CONTENDERS);
      state.settings = { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) };
      state.activeContenderId = parsed.activeContenderId || state.contenders[0]?.id || null;
    } else {
      state.questions = cloneData(DEFAULT_QUESTIONS);
      state.contenders = cloneData(DEFAULT_CONTENDERS);
      state.settings = { ...DEFAULT_SETTINGS };
      state.activeContenderId = state.contenders[0]?.id || null;
    }
  } catch (err) {
    console.error('Failed to load state from localStorage, using defaults:', err);
    state.questions = cloneData(DEFAULT_QUESTIONS);
    state.contenders = cloneData(DEFAULT_CONTENDERS);
    state.settings = { ...DEFAULT_SETTINGS };
    state.activeContenderId = state.contenders[0]?.id || null;
  }

  if (
    replaceLegacyDefaultQuestionBank() ||
    upgradeDefaultDiscussionAnswers(state.questions) ||
    upgradeLegacyBrandingAndContenders()
  ) {
    saveState();
  }

  // Pull live data from Supabase PostgreSQL backend if running on Netlify or local Node server
  syncFromSupabaseCloud();
}

async function syncFromSupabaseCloud() {
  const sbUrl = (state.settings.supabaseUrl || 'https://iyraeklycbsestmpoajf.supabase.co').replace(/\/$/, '');
  const sbKey = (state.settings.supabaseAnonKey || '').trim();
  let migratedQuestionBank = false;

  // 1. Direct Browser-to-Supabase PostgREST sync (Works on Netlify Drag-and-Drop & file://)
  if (sbKey) {
    try {
      setCloudBadge('☁️ Supabase: Syncing...', '#fbbf24');
      const headers = {
        apikey: sbKey,
        'Content-Type': 'application/json'
      };
      if (sbKey.startsWith('eyJ')) {
        headers.Authorization = `Bearer ${sbKey}`;
      }
      const [qRes, cRes, sRes] = await Promise.all([
        fetch(`${sbUrl}/rest/v1/dlso_questions?select=*&order=q_order.asc,id.asc`, { headers }),
        fetch(`${sbUrl}/rest/v1/dlso_contenders?select=*&order=c_order.asc,id.asc`, { headers }),
        fetch(`${sbUrl}/rest/v1/dlso_game_state?id=eq.main&select=*`, { headers })
      ]);

      if (!qRes.ok) throw new Error(`Supabase REST HTTP ${qRes.status}`);
      const [qRows, cRows, sRows] = await Promise.all([qRes.json(), cRes.json(), sRes.json()]);

      if (Array.isArray(qRows) && qRows.length > 0) {
        state.questions = qRows.map((r) => ({
          id: r.id,
          type: r.type,
          category: r.category,
          points: Number(r.points),
          timer: Number(r.timer || 30),
          prompt: r.prompt,
          options: Array.isArray(r.options) ? r.options : [],
          correctIndex: Number(r.correct_index || 0),
          answer: r.answer || '',
          reference: r.reference || '',
          answered: Boolean(r.answered)
        }));
        migratedQuestionBank = replaceLegacyDefaultQuestionBank() || upgradeDefaultDiscussionAnswers(state.questions);
      }

      if (Array.isArray(cRows) && cRows.length > 0) {
        state.contenders = cRows.map((r) => ({
          id: r.id,
          name: r.name,
          group: r.group_name || '',
          score: Number(r.score || 0),
          answeredCount: Number(r.answered_count || 0),
          color: r.color || '#e61919'
        }));
      }

      if (Array.isArray(sRows) && sRows[0]) {
        const savedSettings = sRows[0].settings || {};
        state.settings = {
          ...DEFAULT_SETTINGS,
          ...savedSettings,
          supabaseUrl: sbUrl,
          supabaseAnonKey: sbKey
        };
        if (migratedQuestionBank && state.settings.gameSubtitle === LEGACY_DEFAULT_SUBTITLE) {
          state.settings.gameSubtitle = DEFAULT_QUESTION_SUBTITLE;
        }
        state.activeContenderId = sRows[0].active_contender_id || state.contenders[0]?.id || null;
      }

      migratedQuestionBank = upgradeLegacyBrandingAndContenders() || migratedQuestionBank;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          questions: state.questions,
          contenders: state.contenders,
          settings: state.settings,
          activeContenderId: state.activeContenderId
        })
      );
      renderAll();
      setCloudBadge(`☁️ Supabase Live (${state.questions.length} Qs)`, '#34d399');
      if (migratedQuestionBank) saveState();
      return;
    } catch (err) {
      console.warn('Direct Supabase REST sync error:', err.message);
    }
  }

  // 2. Serverless / Node API endpoint (/api/state)
  if (window.location.protocol === 'file:') {
    setCloudBadge(`💾 ${state.questions.length} Qs Ready (Add Anon Key in Admin for Cloud)`, '#fbbf24');
    return;
  }
  try {
    setCloudBadge('☁️ Supabase: Syncing...', '#fbbf24');
    const res = await fetch('/api/state', { method: 'GET' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.questions) && data.questions.length > 0) {
      migratedQuestionBank = isLegacyDefaultQuestionBank(data.questions);
      state.questions = migratedQuestionBank ? cloneData(DEFAULT_QUESTIONS) : data.questions;
      migratedQuestionBank = upgradeDefaultDiscussionAnswers(state.questions) || migratedQuestionBank;
      if (Array.isArray(data.contenders) && data.contenders.length > 0) {
        state.contenders = data.contenders;
      }
      if (data.settings && Object.keys(data.settings).length > 0) {
        state.settings = { ...DEFAULT_SETTINGS, ...data.settings };
      }
      if (migratedQuestionBank && state.settings.gameSubtitle === LEGACY_DEFAULT_SUBTITLE) {
        state.settings.gameSubtitle = DEFAULT_QUESTION_SUBTITLE;
      }
      state.activeContenderId = data.activeContenderId || state.contenders[0]?.id || null;
      migratedQuestionBank = upgradeLegacyBrandingAndContenders() || migratedQuestionBank;
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          questions: state.questions,
          contenders: state.contenders,
          settings: state.settings,
          activeContenderId: state.activeContenderId
        })
      );
      renderAll();
      setCloudBadge(`☁️ Supabase Connected (${state.questions.length} Qs)`, '#34d399');
      if (migratedQuestionBank) saveState();
    }
  } catch (err) {
    console.warn('Supabase cloud fetch fallback to localStorage:', err.message);
    setCloudBadge(`💾 ${state.questions.length} Qs Ready (Add Anon Key in Admin for Cloud)`, '#fbbf24');
  }
}

let cloudSaveTimer = null;

function saveState() {
  const payload = {
    questions: state.questions,
    contenders: state.contenders,
    settings: state.settings,
    activeContenderId: state.activeContenderId
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.error('Failed to save state locally:', err);
  }

  const sbUrl = (state.settings.supabaseUrl || 'https://iyraeklycbsestmpoajf.supabase.co').replace(/\/$/, '');
  const sbKey = (state.settings.supabaseAnonKey || '').trim();

  // Debounced sync to Supabase
  if (cloudSaveTimer) clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(async () => {
    // 1. Direct Browser-to-Supabase REST save (works on Netlify Drag-and-Drop!)
    if (sbKey) {
      try {
        setCloudBadge('☁️ Supabase: Saving...', '#fbbf24');
        const headers = {
          apikey: sbKey,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates'
        };
        if (sbKey.startsWith('eyJ')) {
          headers.Authorization = `Bearer ${sbKey}`;
        }

        const qRows = state.questions.map((q, idx) => ({
          id: q.id,
          q_order: idx + 1,
          type: q.type || 'mcq',
          category: q.category || 'Book of Daniel',
          points: Number(q.points || 10),
          timer: Number(q.timer || 30),
          prompt: q.prompt || '',
          options: q.options || [],
          correct_index: Number(q.correctIndex || 0),
          answer: q.answer || '',
          reference: q.reference || '',
          answered: Boolean(q.answered),
          updated_at: new Date().toISOString()
        }));

        const cRows = state.contenders.map((c, idx) => ({
          id: c.id,
          c_order: idx + 1,
          name: c.name || 'Contender',
          group_name: c.group || '',
          score: Number(c.score || 0),
          answered_count: Number(c.answeredCount || 0),
          color: c.color || '#e61919',
          updated_at: new Date().toISOString()
        }));
        const keepQuestionIds = qRows
          .map((q) => `"${String(q.id).replace(/"/g, '\\"')}"`)
          .join(',');
        const staleQuestionFilter = qRows.length
          ? `not.in.(${keepQuestionIds})`
          : 'not.is.null';

        const responses = await Promise.all([
          fetch(`${sbUrl}/rest/v1/dlso_questions`, {
            method: 'POST',
            headers,
            body: JSON.stringify(qRows)
          }),
          fetch(`${sbUrl}/rest/v1/dlso_questions?id=${encodeURIComponent(staleQuestionFilter)}`, {
            method: 'DELETE',
            headers
          }),
          fetch(`${sbUrl}/rest/v1/dlso_contenders`, {
            method: 'POST',
            headers,
            body: JSON.stringify(cRows)
          }),
          fetch(`${sbUrl}/rest/v1/dlso_game_state`, {
            method: 'POST',
            headers,
            body: JSON.stringify([
              {
                id: 'main',
                settings: state.settings,
                active_contender_id: state.activeContenderId,
                updated_at: new Date().toISOString()
              }
            ])
          })
        ]);

        const failedResponse = responses.find((response) => !response.ok);
        if (failedResponse) throw new Error(`Supabase REST save failed (HTTP ${failedResponse.status})`);

        setCloudBadge(`☁️ Supabase Saved ✓ (${state.questions.length} Qs)`, '#34d399');
        return;
      } catch (err) {
        console.warn('Direct Supabase REST save error:', err.message);
      }
    }

    if (window.location.protocol === 'file:') return;

    // 2. Fallback to /api/state (Node server or Netlify Function)
    try {
      setCloudBadge('☁️ Supabase: Saving...', '#fbbf24');
      const res = await fetch('/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setCloudBadge(`☁️ Supabase Saved ✓ (${state.questions.length} Qs)`, '#34d399');
      } else {
        throw new Error(data.error || 'Save failed');
      }
    } catch (err) {
      setCloudBadge(`💾 Saved Locally (${state.questions.length} Qs)`, '#fbbf24');
    }
  }, 350);
}

// ==========================================
// TOAST NOTIFICATION HELPER
// ==========================================
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast-msg';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 250);
  }, 3200);
}

// ==========================================
// WHEEL SLICES COMPUTATION & HIGH-CAPACITY CANVAS RENDERER (Supports 50+ Slices)
// ==========================================
function getWheelSlices() {
  const filteredQuestions = state.questions.filter((q) => {
    if (state.settings.removeAnsweredFromWheel && q.answered) return false;
    if (state.categoryFilter !== 'ALL' && q.category !== state.categoryFilter) return false;
    if (state.typeFilter !== 'ALL' && q.type !== state.typeFilter) return false;
    return true;
  });

  const slices = filteredQuestions.map((q) => {
    const globalIndex = state.questions.findIndex((item) => item.id === q.id) + 1;
    return {
      kind: 'question',
      questionId: q.id,
      qNumber: globalIndex,
      label: `Q${globalIndex}`,
      subLabel: `${q.points}m`,
      fullTitle: `Question #${globalIndex} (${q.points} Marks)`,
      points: q.points,
      category: q.category
    };
  });

  // Add special game show slices distributed evenly around the wheel if enabled
  if (state.settings.includeSpecialWedges && slices.length >= 2) {
    const specials = [
      {
        kind: 'special',
        specialType: 'DOUBLE',
        label: '2×',
        longLabel: '🔥 2× MARKS',
        subLabel: 'Double Next',
        fullTitle: 'DOUBLE MARKS (2× Next Question!)',
        customColor: { bg: '#b45309', text: '#fef08a', accent: '#ffffff' }
      },
      {
        kind: 'special',
        specialType: 'BONUS5',
        label: '+5m',
        longLabel: '🎁 +5 BONUS',
        subLabel: 'Free Marks',
        fullTitle: '+5 BONUS MARKS & Spin Again!',
        customColor: { bg: '#047857', text: '#ffffff', accent: '#fde047' }
      },
      {
        kind: 'special',
        specialType: 'SPIN_AGAIN',
        label: 'SPIN',
        longLabel: '🎡 FREE SPIN',
        subLabel: 'Spin Again',
        fullTitle: 'FREE SPIN — Spin the Wheel Again!',
        customColor: { bg: '#6d28d9', text: '#ffffff', accent: '#fde047' }
      }
    ];

    // Interleave special wedges evenly around the wheel instead of clumping at the end
    const step = Math.max(1, Math.floor(slices.length / specials.length));
    specials.forEach((sp, idx) => {
      const insertPos = Math.min(slices.length, (idx + 1) * step + idx);
      slices.splice(insertPos, 0, sp);
    });
  }

  return slices;
}

function drawWheel() {
  const canvas = document.getElementById('wheelCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const cx = width / 2;
  const cy = height / 2;
  const outerRadius = Math.min(cx, cy) - 10;
  const rimWidth = 20;
  const wheelRadius = outerRadius - rimWidth;

  ctx.clearRect(0, 0, width, height);

  const slices = getWheelSlices();

  // Draw metallic outer rim
  const rimGrad = ctx.createRadialGradient(cx, cy, wheelRadius, cx, cy, outerRadius);
  rimGrad.addColorStop(0, '#78350f');
  rimGrad.addColorStop(0.35, '#fbbf24');
  rimGrad.addColorStop(0.7, '#fef08a');
  rimGrad.addColorStop(1, '#92400e');

  ctx.beginPath();
  ctx.arc(cx, cy, outerRadius, 0, Math.PI * 2);
  ctx.fillStyle = rimGrad;
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#e61919';
  ctx.stroke();

  // Studio bulb lights around the outer rim
  const bulbCount = 32;
  for (let i = 0; i < bulbCount; i++) {
    const angle = (i * (Math.PI * 2)) / bulbCount + state.wheelAngle * 0.25;
    const bx = cx + Math.cos(angle) * (outerRadius - rimWidth / 2);
    const by = cy + Math.sin(angle) * (outerRadius - rimWidth / 2);
    ctx.beginPath();
    ctx.arc(bx, by, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? '#fef08a' : '#ff4d4d';
    ctx.fill();
  }

  if (slices.length === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, wheelRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#1b0f3e';
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.font = '800 24px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ALL QUESTIONS COMPLETED!', cx, cy - 70);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText('Click "Restore Taken Questions" or change filter', cx, cy + 85);
    return;
  }

  const count = slices.length;
  const arcSize = (Math.PI * 2) / count;

  // Dynamic sizing for 1 to 60+ slices on the wheel
  let fontSize = 20;
  let pegRadius = 5;
  let dividerWidth = 2;

  if (count > 45) {
    fontSize = 11.5;
    pegRadius = 2.6;
    dividerWidth = 1;
  } else if (count > 32) {
    fontSize = 13;
    pegRadius = 3.2;
    dividerWidth = 1.2;
  } else if (count > 22) {
    fontSize = 15;
    pegRadius = 3.8;
    dividerWidth = 1.5;
  } else if (count > 14) {
    fontSize = 17;
    pegRadius = 4.4;
    dividerWidth = 1.8;
  }

  slices.forEach((slice, i) => {
    const startAngle = state.wheelAngle + i * arcSize;
    const endAngle = startAngle + arcSize;
    const palette = slice.customColor || SLICE_PALETTE[i % SLICE_PALETTE.length];

    // Wedge fill
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, wheelRadius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = palette.bg;
    ctx.fill();

    // Wedge divider line
    ctx.lineWidth = dividerWidth;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.stroke();

    // Draw text inside slice near outer rim for maximum separation even with 50+ slices
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(startAngle + arcSize / 2);

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = palette.text;
    ctx.font = `900 ${fontSize}px Inter, sans-serif`;

    if (count > 30) {
      // Compact single-line radial label near outer rim (e.g. "Q42 • 15m" or "Q42")
      const compactText =
        slice.kind === 'special'
          ? `${slice.label}`
          : count > 44
          ? `${slice.label}·${slice.points}`
          : `${slice.label} (${slice.subLabel})`;
      ctx.fillText(compactText, wheelRadius - 14, 0);
    } else {
      const displayLabel = slice.kind === 'special' && slice.longLabel ? slice.longLabel : slice.label;
      ctx.fillText(displayLabel, wheelRadius - 20, -4);
      if (slice.subLabel) {
        ctx.fillStyle = palette.accent;
        ctx.font = `700 ${Math.max(10, fontSize - 4)}px Inter, sans-serif`;
        ctx.fillText(slice.subLabel, wheelRadius - 20, 12);
      }
    }

    ctx.restore();

    // Draw metallic peg at slice boundary
    const pegX = cx + Math.cos(startAngle) * (wheelRadius - 5);
    const pegY = cy + Math.sin(startAngle) * (wheelRadius - 5);
    ctx.beginPath();
    ctx.arc(pegX, pegY, pegRadius, 0, Math.PI * 2);
    ctx.fillStyle = '#fef08a';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#090418';
    ctx.stroke();
  });
}

// Determine which slice is currently under the right-hand pointer (angle 0 rad)
function getSliceIndexAtPointer(angle, sliceCount) {
  if (sliceCount === 0) return -1;
  const twoPi = Math.PI * 2;
  const arcSize = twoPi / sliceCount;
  // Pointer is at 0 radians (3 o'clock right side)
  const normalizedAngle = ((twoPi - (angle % twoPi)) + twoPi) % twoPi;
  return Math.floor(normalizedAngle / arcSize) % sliceCount;
}

// Spin the Wheel with smooth physics easing
function spinWheel() {
  if (state.isSpinning) return;
  const slices = getWheelSlices();
  if (slices.length === 0) {
    showToast('No unanswered questions on the wheel! Click "Restore Taken Questions" or adjust the filter.');
    return;
  }

  state.isSpinning = true;
  const container = document.getElementById('wheelContainer');
  const spinBtnMain = document.getElementById('btnSpinMain');
  const spinBtnCenter = document.getElementById('wheelCenterSpinBtn');
  const pointerEl = document.getElementById('wheelPointer');

  if (container) container.classList.add('spinning');
  if (spinBtnMain) spinBtnMain.disabled = true;
  if (spinBtnCenter) spinBtnCenter.disabled = true;

  updateWheelBanner('SPINNING...', 'The Wheel of the Word is spinning!', 'Watch the pointer on the right...');

  const durationMs = Math.max(2000, (Number(state.settings.spinDuration) || 5) * 1000);
  const startAngle = state.wheelAngle;
  // Spin between 6 and 9 full rotations + random offset
  const extraSpins = (6 + Math.random() * 3.5) * Math.PI * 2;
  const targetAngle = startAngle + extraSpins;
  const startTime = performance.now();
  let lastSliceIndex = getSliceIndexAtPointer(startAngle, slices.length);
  let lastTickTime = 0;

  function animateFrame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    // Quartic ease-out for realistic game show wheel deceleration
    const eased = 1 - Math.pow(1 - progress, 4);

    state.wheelAngle = startAngle + (targetAngle - startAngle) * eased;
    drawWheel();

    const currentSliceIndex = getSliceIndexAtPointer(state.wheelAngle, slices.length);
    if (currentSliceIndex !== lastSliceIndex) {
      lastSliceIndex = currentSliceIndex;
      // Throttle audio ticks slightly at ultra-high speed when 50 slices are on the wheel
      if (now - lastTickTime > 22) {
        lastTickTime = now;
        sound.playTick();
        if (pointerEl) {
          pointerEl.classList.add('tick-bounce');
          setTimeout(() => pointerEl.classList.remove('tick-bounce'), 42);
        }
      }
    }

    if (progress < 1) {
      wheelAnimationFrameId = requestAnimationFrame(animateFrame);
    } else {
      wheelAnimationFrameId = null;
      state.isSpinning = false;
      if (container) container.classList.remove('spinning');
      if (spinBtnMain) spinBtnMain.disabled = false;
      if (spinBtnCenter) spinBtnCenter.disabled = false;

      const winningSlice = slices[currentSliceIndex];
      handleWheelLanded(winningSlice);
    }
  }

  wheelAnimationFrameId = requestAnimationFrame(animateFrame);
}

function handleWheelLanded(slice) {
  if (!slice) return;
  sound.playQuestionLand();

  if (slice.kind === 'special') {
    if (slice.specialType === 'DOUBLE') {
      state.activeMultiplier = 2;
      renderMultiplierBanner();
      updateWheelBanner(
        '🔥 2× DOUBLE MARKS ACTIVATED!',
        'Spin again! The next question is worth DOUBLE MARKS!',
        'Click SPIN THE WHEEL to draw the 2× question.'
      );
      showToast('🔥 DOUBLE MARKS! Spin again for a 2× points question!');
    } else if (slice.specialType === 'BONUS5') {
      const contender = getActiveContender();
      if (contender) {
        contender.score += 5;
        saveState();
        renderContenders();
        showToast(`🎁 +5 Bonus Marks awarded to ${contender.name}! Spin again!`);
        updateWheelBanner(
          '🎁 +5 BONUS MARKS!',
          `${contender.name} receives +5 Free Bonus Marks!`,
          'Now spin the wheel again to draw their Bible question!'
        );
      } else {
        updateWheelBanner('🎁 +5 BONUS SLICE!', 'Select a contender and spin again!', '');
      }
    } else if (slice.specialType === 'SPIN_AGAIN') {
      updateWheelBanner(
        '🎡 FREE SPIN!',
        'Landed on Free Spin — Spin the Wheel Again!',
        'Press Spacebar or click SPIN THE WHEEL.'
      );
      showToast('🎡 Landed on Free Spin! Spin again!');
    }
    return;
  }

  // Landed on a Question Slice
  updateWheelBanner(
    '🎯 QUESTION SELECTED!',
    `${slice.fullTitle} — ${slice.category}`,
    'Look at the Question Box directly below to answer and award marks.'
  );

  openQuestionInStage(slice.questionId);
}

function updateWheelBanner(tag, headline, sub) {
  const tagEl = document.getElementById('wheelStatusTag');
  const headEl = document.getElementById('wheelStatusHeadline');
  const subEl = document.getElementById('wheelStatusSub');
  if (tagEl) tagEl.textContent = tag;
  if (headEl) headEl.textContent = headline;
  if (subEl) subEl.innerHTML = sub;
}

function renderMultiplierBanner() {
  const banner = document.getElementById('multiplierBanner');
  if (!banner) return;
  if (state.activeMultiplier > 1) {
    banner.classList.add('active');
  } else {
    banner.classList.remove('active');
  }
}

// ==========================================
// QUESTION STAGE BOX (UNDER THE WHEEL)
// ==========================================
function openQuestionInStage(questionId) {
  const q = state.questions.find((item) => item.id === questionId);
  if (!q) return;

  state.activeQuestionId = q.id;
  state.selectedMcqIndex = null;
  state.isAnswerRevealed = false;

  const qNumber = state.questions.findIndex((item) => item.id === q.id) + 1;
  const effectivePoints = q.points * state.activeMultiplier;

  const emptyState = document.getElementById('questionEmptyState');
  const activeContent = document.getElementById('questionActiveContent');
  const stageCard = document.getElementById('questionStageCard');

  if (emptyState) emptyState.style.display = 'none';
  if (activeContent) activeContent.style.display = 'block';
  if (stageCard) stageCard.classList.add('active-question');

  // Badges
  document.getElementById('qDisplayNumber').textContent = `QUESTION #${qNumber} OF ${state.questions.length}`;
  document.getElementById('qDisplayCategory').textContent = q.category;
  document.getElementById('qDisplayType').textContent =
    q.type === 'mcq' ? 'Multiple Choice' : 'Short Answer';
  document.getElementById('qDisplayMarks').textContent =
    state.activeMultiplier > 1
      ? `🔥 ${effectivePoints} MARKS (2×)`
      : `⭐ ${effectivePoints} MARKS`;

  // Question Prompt
  document.getElementById('qDisplayPrompt').textContent = q.prompt;

  // Hide Answer Reveal Box initially
  const revealBox = document.getElementById('answerRevealBox');
  if (revealBox) revealBox.style.display = 'none';

  // Render MCQ vs Short Answer
  const mcqContainer = document.getElementById('mcqOptionsContainer');
  const shortContainer = document.getElementById('shortAnswerContainer');
  const shortInput = document.getElementById('shortAnswerHostInput');
  if (shortInput) shortInput.value = '';

  if (q.type === 'mcq') {
    mcqContainer.style.display = 'grid';
    shortContainer.style.display = 'none';
    renderMcqOptions(q);
  } else {
    mcqContainer.style.display = 'none';
    shortContainer.style.display = 'flex';
  }

  // Update Scoring Buttons labels with effective marks
  const halfPoints = Math.round((effectivePoints / 2) * 10) / 10;
  document.getElementById('btnScoreFull').textContent = `✅ Correct! (+${effectivePoints} Marks)`;
  document.getElementById('btnScoreHalf').textContent = `➗ Half Marks (+${halfPoints} Marks)`;

  // Populate Scoring Contender Select
  populateScoringContenderDropdown();

  // Setup Timer
  resetQuestionTimer(q.timer || 30, state.settings.autoStartTimer);

  // Update Question Grid Tracker highlight
  renderQuestionTrackerGrid();

  // Smooth scroll Question Box into comfortable view
  stageCard.scrollIntoView({
    behavior: 'smooth',
    block: window.innerWidth <= 768 ? 'start' : 'nearest'
  });
}

function renderMcqOptions(q) {
  const container = document.getElementById('mcqOptionsContainer');
  if (!container) return;
  container.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];

  (q.options || []).forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mcq-option-btn';
    if (state.selectedMcqIndex === idx) {
      btn.classList.add('selected');
    }
    if (state.isAnswerRevealed) {
      if (idx === Number(q.correctIndex)) {
        btn.classList.add('correct-reveal');
      } else if (state.selectedMcqIndex === idx) {
        btn.classList.add('wrong-reveal');
      }
    }

    btn.innerHTML = `
      <span class="mcq-letter">${letters[idx] || idx + 1}</span>
      <span>${escapeHtml(optText)}</span>
    `;

    btn.addEventListener('click', () => {
      if (state.isAnswerRevealed) return;
      state.selectedMcqIndex = idx;
      sound.playTick();
      renderMcqOptions(q);
    });

    container.appendChild(btn);
  });
}

function revealCurrentAnswer() {
  const q = state.questions.find((item) => item.id === state.activeQuestionId);
  if (!q) return;

  stopQuestionTimer();
  state.isAnswerRevealed = true;

  if (q.type === 'mcq') {
    renderMcqOptions(q);
    const letters = ['A', 'B', 'C', 'D'];
    const correctLetter = letters[q.correctIndex] || '';
    const correctText = (q.options && q.options[q.correctIndex]) || q.answer || '';
    document.getElementById('answerRevealText').textContent = `${correctLetter}. ${correctText}`;

    if (state.selectedMcqIndex !== null) {
      if (state.selectedMcqIndex === Number(q.correctIndex)) {
        sound.playCorrect();
      } else {
        sound.playWrong();
      }
    } else {
      sound.playQuestionLand();
    }
  } else {
    document.getElementById('answerRevealText').textContent = q.answer || 'See Scripture Reference';
    sound.playQuestionLand();
  }

  document.getElementById('answerRevealRef').textContent = q.reference || '';
  document.getElementById('answerRevealBox').style.display = 'flex';
}

function closeQuestionBox() {
  stopQuestionTimer();
  state.activeQuestionId = null;
  state.selectedMcqIndex = null;
  state.isAnswerRevealed = false;

  document.getElementById('questionEmptyState').style.display = 'flex';
  document.getElementById('questionActiveContent').style.display = 'none';
  document.getElementById('questionStageCard').classList.remove('active-question');
  renderQuestionTrackerGrid();
}

// ==========================================
// QUESTION TIMER ENGINE
// ==========================================
function resetQuestionTimer(seconds = 30, autoStart = false) {
  stopQuestionTimer();
  state.timerTotalSeconds = seconds;
  state.timerSecondsLeft = seconds;
  updateTimerDisplay();
  if (autoStart) {
    startQuestionTimer();
  }
}

function startQuestionTimer() {
  if (state.timerRunning) return;
  if (state.timerSecondsLeft <= 0) {
    state.timerSecondsLeft = state.timerTotalSeconds;
  }
  state.timerRunning = true;
  document.getElementById('btnTimerToggle').textContent = '⏸ Pause';

  state.timerIntervalId = setInterval(() => {
    state.timerSecondsLeft = Math.max(0, state.timerSecondsLeft - 1);
    updateTimerDisplay();

    if (state.timerSecondsLeft > 0 && state.timerSecondsLeft <= 5) {
      sound.playTimerBeep(true);
    } else if (state.timerSecondsLeft === 0) {
      stopQuestionTimer();
      sound.playWrong();
      showToast('⏰ Time is up!');
    }
  }, 1000);
}

function stopQuestionTimer() {
  state.timerRunning = false;
  if (state.timerIntervalId) {
    clearInterval(state.timerIntervalId);
    state.timerIntervalId = null;
  }
  const btn = document.getElementById('btnTimerToggle');
  if (btn) btn.textContent = '▶ Start';
}

function toggleQuestionTimer() {
  if (!state.activeQuestionId) return;
  if (state.timerRunning) {
    stopQuestionTimer();
  } else {
    startQuestionTimer();
  }
}

function updateTimerDisplay() {
  const readout = document.getElementById('timerReadout');
  const fill = document.getElementById('timerProgressFill');
  if (readout) {
    readout.textContent = `${state.timerSecondsLeft}s`;
    if (state.timerSecondsLeft <= 5 && state.timerSecondsLeft > 0) {
      readout.classList.add('urgent');
    } else {
      readout.classList.remove('urgent');
    }
  }
  if (fill) {
    const pct = state.timerTotalSeconds > 0
      ? (state.timerSecondsLeft / state.timerTotalSeconds) * 100
      : 0;
    fill.style.width = `${pct}%`;
  }
}

// ==========================================
// HOST SCORING & CONTENDER TURN MANAGEMENT
// ==========================================
function getActiveContender() {
  return state.contenders.find((c) => c.id === state.activeContenderId) || state.contenders[0] || null;
}

function populateScoringContenderDropdown() {
  const select = document.getElementById('scoringContenderSelect');
  if (!select) return;
  select.innerHTML = '';
  state.contenders.forEach((c) => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = `${c.name} (${c.score} Marks)`;
    if (c.id === state.activeContenderId) opt.selected = true;
    select.appendChild(opt);
  });
}

function awardPointsForCurrentQuestion(multiplierFraction = 1) {
  const q = state.questions.find((item) => item.id === state.activeQuestionId);
  if (!q) return;

  const targetContenderId = document.getElementById('scoringContenderSelect').value || state.activeContenderId;
  const contender = state.contenders.find((c) => c.id === targetContenderId);

  const effectiveBase = q.points * state.activeMultiplier;
  const pointsEarned = Math.round(effectiveBase * multiplierFraction * 10) / 10;

  if (contender && pointsEarned > 0) {
    contender.score = Math.round((contender.score + pointsEarned) * 10) / 10;
    contender.answeredCount = (contender.answeredCount || 0) + 1;
    sound.playCorrect();
    launchConfetti(45);
    showToast(`✅ +${pointsEarned} Marks awarded to ${contender.name}!`);
  } else {
    sound.playWrong();
    showToast(`❌ 0 Marks recorded for ${contender ? contender.name : 'Contender'}.`);
  }

  // Mark question answered & reset any 2X multiplier
  q.answered = true;
  state.activeMultiplier = 1;
  renderMultiplierBanner();

  saveState();
  closeQuestionBox();
  advanceToNextContender();
  renderAll();
}

function passQuestionToBonus() {
  if (!state.activeQuestionId) return;
  advanceToNextContender();
  populateScoringContenderDropdown();
  const c = getActiveContender();
  resetQuestionTimer(15, true); // 15s bonus timer
  showToast(`↪ Passed for Bonus Attempt to ${c ? c.name : 'Next Contender'} (15s)!`);
}

function markCompleteAndNext() {
  const q = state.questions.find((item) => item.id === state.activeQuestionId);
  if (q) q.answered = true;
  state.activeMultiplier = 1;
  renderMultiplierBanner();
  saveState();
  closeQuestionBox();
  advanceToNextContender();
  renderAll();
}

function advanceToNextContender() {
  if (state.contenders.length === 0) return;
  const idx = state.contenders.findIndex((c) => c.id === state.activeContenderId);
  const nextIdx = (idx + 1) % state.contenders.length;
  state.activeContenderId = state.contenders[nextIdx].id;
  saveState();
  renderContenders();
}

// ==========================================
// RENDER UI: HEADER, CONTENDERS, TRACKER, FILTERS
// ==========================================
function renderBrandingAndHeader() {
  document.getElementById('orgTitleDisplay').textContent = state.settings.orgName || 'CHRISTIAN BIBLE QUIZ';
  document.getElementById('gameTitleDisplay').textContent = state.settings.gameTitle || 'BIBLE QUIZ STAR SEARCH 66';
  document.getElementById('gameSubtitleDisplay').textContent =
    state.settings.gameSubtitle || DEFAULT_QUESTION_SUBTITLE;

  const soundBtn = document.getElementById('btnToggleSound');
  if (soundBtn) {
    soundBtn.textContent = state.settings.soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
  }

  const headerLogoImg = document.getElementById('headerLogoImg');
  const wheelLogoImg = document.getElementById('wheelCenterLogoImg');
  const headerFallback = document.getElementById('headerFallbackSvg');
  const wheelFallback = document.getElementById('wheelFallbackSvg');

  if (state.settings.customLogoDataUrl) {
    if (headerLogoImg) {
      headerLogoImg.src = state.settings.customLogoDataUrl;
      headerLogoImg.style.display = 'block';
    }
    if (wheelLogoImg) {
      wheelLogoImg.src = state.settings.customLogoDataUrl;
      wheelLogoImg.style.display = 'block';
    }
    if (headerFallback) headerFallback.style.display = 'none';
    if (wheelFallback) wheelFallback.style.display = 'none';
  }
}

function renderContenders() {
  const container = document.getElementById('contendersListContainer');
  if (!container) return;

  if (!state.contenders.some((c) => c.id === state.activeContenderId) && state.contenders.length > 0) {
    state.activeContenderId = state.contenders[0].id;
  }

  const activeContender = getActiveContender();
  document.getElementById('activeContenderBannerName').textContent =
    activeContender ? activeContender.name : 'No Contender';
  document.getElementById('activeContenderBannerScore').textContent =
    activeContender ? `${activeContender.score} Marks` : '0 Marks';

  const rankedIds = [...state.contenders]
    .sort((a, b) => b.score - a.score)
    .map((c) => c.id);

  const displayList = state.settings.sortContendersByScore
    ? [...state.contenders].sort((a, b) => b.score - a.score)
    : [...state.contenders];

  container.innerHTML = '';

  displayList.forEach((c) => {
    const rankPos = rankedIds.indexOf(c.id) + 1;
    const isTurn = c.id === state.activeContenderId;

    const item = document.createElement('div');
    item.className = `contender-item ${isTurn ? 'active-turn' : ''}`;

    const rankClass = rankPos <= 3 ? `rank-${rankPos}` : '';

    item.innerHTML = `
      <div class="contender-left">
        <div class="rank-badge ${rankClass}" style="border-bottom: 3px solid ${c.color || '#e61919'};">
          #${rankPos}
        </div>
        <div class="contender-info">
          <div class="contender-name-row">
            <span class="contender-name">${escapeHtml(c.name)}</span>
            ${isTurn ? '<span class="turn-pill">HOT SEAT</span>' : ''}
          </div>
          <div class="contender-meta">${escapeHtml(c.group || 'Contender')} • ${c.answeredCount || 0} solved</div>
        </div>
      </div>
      <div class="contender-right">
        <div class="contender-score">${c.score}</div>
        <div class="score-nudge-btns">
          <button class="nudge-btn" data-action="plus" title="Add +5 Marks">+</button>
          <button class="nudge-btn" data-action="minus" title="Subtract 5 Marks">−</button>
        </div>
      </div>
    `;

    item.addEventListener('click', (e) => {
      const btn = e.target.closest('.nudge-btn');
      if (btn) {
        e.stopPropagation();
        const delta = btn.dataset.action === 'plus' ? 5 : -5;
        c.score = Math.max(0, c.score + delta);
        saveState();
        renderContenders();
        if (state.activeQuestionId) populateScoringContenderDropdown();
        return;
      }
      state.activeContenderId = c.id;
      saveState();
      renderContenders();
      if (state.activeQuestionId) populateScoringContenderDropdown();
    });

    container.appendChild(item);
  });

  const sortBtn = document.getElementById('btnSortContenders');
  if (sortBtn) {
    sortBtn.textContent = state.settings.sortContendersByScore ? '⇅ Sort: Score' : '⇅ Sort: Turn';
  }
}

function renderCategoryFilterOptions() {
  const select = document.getElementById('categoryFilterSelect');
  if (!select) return;
  const categories = Array.from(new Set(state.questions.map((q) => q.category).filter(Boolean)));
  const current = state.categoryFilter;

  select.innerHTML = `<option value="ALL">All Chapters (${state.questions.length} Questions)</option>`;
  categories.forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = cat;
    if (cat === current) opt.selected = true;
    select.appendChild(opt);
  });
}

function renderWheelStatsAndTracker() {
  const total = state.questions.length;
  const answered = state.questions.filter((q) => q.answered).length;
  const onWheel = getWheelSlices().filter((s) => s.kind === 'question').length;

  document.getElementById('statOnWheelCount').textContent = onWheel;
  document.getElementById('statAnsweredCount').textContent = answered;
  document.getElementById('statTotalBankCount').textContent = total;
  document.getElementById('trackerSummaryText').textContent = `${total - answered} / ${total} available`;

  renderQuestionTrackerGrid();
}

function renderQuestionTrackerGrid() {
  const grid = document.getElementById('questionPillsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  state.questions.forEach((q, idx) => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = `q-grid-pill ${q.answered ? 'answered' : ''} ${state.activeQuestionId === q.id ? 'active-now' : ''}`;
    pill.title = q.answered
      ? `Q${idx + 1}: Taken — tap to reopen or retake this question. Use Restore Taken Questions to put it back on the wheel.`
      : `Q${idx + 1}: ${q.category} (${q.points} Marks) — tap to open this question.`;
    pill.innerHTML = `
      <div>Q${idx + 1}${q.answered ? ' ✓' : ''}</div>
      <span>${q.points}m</span>
    `;

    pill.addEventListener('click', () => {
      openQuestionInStage(q.id);
    });

    pill.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      q.answered = !q.answered;
      saveState();
      renderAll();
      showToast(`Question #${idx + 1} marked as ${q.answered ? 'Answered' : 'Unanswered'}.`);
    });

    grid.appendChild(pill);
  });
}

// ==========================================
// ADMIN PORTAL LOGIC (CRUD FOR QUESTIONS & CONTENDERS)
// ==========================================
function renderAdminPortal() {
  document.getElementById('adminQCountBadge').textContent = state.questions.length;
  document.getElementById('adminCCountBadge').textContent = state.contenders.length;

  const searchVal = (document.getElementById('adminSearchQuestions')?.value || '').toLowerCase().trim();
  const qListEl = document.getElementById('adminQuestionsList');
  if (qListEl) {
    qListEl.innerHTML = '';
    state.questions.forEach((q, idx) => {
      const hay = `q${idx + 1} ${q.prompt} ${q.category} ${q.answer} ${q.reference}`.toLowerCase();
      if (searchVal && !hay.includes(searchVal)) return;

      const card = document.createElement('div');
      card.className = 'admin-q-item';
      card.innerHTML = `
        <div class="admin-q-item-main" style="flex:1; min-width:0;">
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap; margin-bottom:0.35rem;">
            <span class="q-badge q-badge-number" style="font-size:0.7rem; padding:0.15rem 0.55rem;">Q${idx + 1}</span>
            <span class="q-badge q-badge-category" style="font-size:0.7rem; padding:0.15rem 0.55rem;">${escapeHtml(q.category)}</span>
            <span class="q-badge q-badge-type" style="font-size:0.7rem; padding:0.15rem 0.55rem;">${q.type === 'mcq' ? 'MCQ' : 'Short Answer'}</span>
            <span class="q-badge q-badge-marks" style="font-size:0.7rem; padding:0.15rem 0.55rem;">${q.points} Marks • ${q.timer}s</span>
            ${q.answered ? '<span style="font-size:0.7rem; color:#34d399; font-weight:800;">✔ Answered</span>' : ''}
          </div>
          <div style="font-weight:700; font-size:0.93rem; margin-bottom:0.25rem; line-height:1.45;">${escapeHtml(q.prompt)}</div>
          <div style="font-size:0.8rem; color:var(--gold-light); line-height:1.4; word-break:break-word;">
            <strong>Answer:</strong> ${escapeHtml(
              q.type === 'mcq' ? `${['A', 'B', 'C', 'D'][q.correctIndex]}. ${q.options?.[q.correctIndex] || ''}` : q.answer
            )}
            ${q.reference ? `<span style="color:var(--text-dim);"> — ${escapeHtml(q.reference)}</span>` : ''}
          </div>
        </div>
        <div class="admin-q-item-actions" style="display:flex; flex-direction:column; gap:0.35rem; flex-shrink:0;">
          <button class="btn btn-sm" data-action="edit">✏ Edit</button>
          <button class="btn btn-sm" data-action="toggle">${q.answered ? '↺ Restore' : '✔ Mark Done'}</button>
          <button class="btn btn-sm btn-danger" data-action="delete">🗑 Delete</button>
        </div>
      `;

      card.querySelector('[data-action="edit"]').addEventListener('click', () => loadQuestionIntoForm(q));
      card.querySelector('[data-action="toggle"]').addEventListener('click', () => {
        q.answered = !q.answered;
        saveState();
        renderAll();
        renderAdminPortal();
      });
      card.querySelector('[data-action="delete"]').addEventListener('click', () => {
        state.questions = state.questions.filter((item) => item.id !== q.id);
        saveState();
        renderAll();
        renderAdminPortal();
        showToast('Question deleted.');
      });

      qListEl.appendChild(card);
    });
  }

  // Render Admin Contenders List
  const cListEl = document.getElementById('adminContendersList');
  if (cListEl) {
    cListEl.innerHTML = '';
    state.contenders.forEach((c, idx) => {
      const row = document.createElement('div');
      row.className = 'admin-q-item admin-contender-row';
      row.style.alignItems = 'center';
      row.innerHTML = `
        <div class="admin-contender-main" style="display:flex; align-items:center; gap:0.75rem; min-width:0;">
          <div style="width:18px; height:18px; border-radius:50%; flex-shrink:0; background:${c.color || '#e61919'};"></div>
          <div style="min-width:0;">
            <div style="font-weight:800; font-size:0.96rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(c.name)}</div>
            <div style="font-size:0.78rem; color:var(--text-dim);">${escapeHtml(c.group || '')} • Score: <strong style="color:var(--gold-bright);">${c.score} Marks</strong></div>
          </div>
        </div>
        <div class="admin-contender-actions" style="display:flex; gap:0.4rem; flex-shrink:0;">
          <button class="btn btn-sm" data-action="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button class="btn btn-sm" data-action="down" ${idx === state.contenders.length - 1 ? 'disabled' : ''}>↓</button>
          <button class="btn btn-sm" data-action="edit">✏ Edit</button>
          <button class="btn btn-sm btn-danger" data-action="delete">🗑</button>
        </div>
      `;

      row.querySelector('[data-action="up"]').addEventListener('click', () => {
        if (idx === 0) return;
        const temp = state.contenders[idx - 1];
        state.contenders[idx - 1] = state.contenders[idx];
        state.contenders[idx] = temp;
        saveState();
        renderAll();
        renderAdminPortal();
      });

      row.querySelector('[data-action="down"]').addEventListener('click', () => {
        if (idx >= state.contenders.length - 1) return;
        const temp = state.contenders[idx + 1];
        state.contenders[idx + 1] = state.contenders[idx];
        state.contenders[idx] = temp;
        saveState();
        renderAll();
        renderAdminPortal();
      });

      row.querySelector('[data-action="edit"]').addEventListener('click', () => loadContenderIntoForm(c));
      row.querySelector('[data-action="delete"]').addEventListener('click', () => {
        state.contenders = state.contenders.filter((item) => item.id !== c.id);
        saveState();
        renderAll();
        renderAdminPortal();
        showToast('Contender removed.');
      });

      cListEl.appendChild(row);
    });
  }

  // Sync Settings Form
  document.getElementById('setOrgName').value = state.settings.orgName || '';
  document.getElementById('setGameTitle').value = state.settings.gameTitle || '';
  document.getElementById('setGameSubtitle').value = state.settings.gameSubtitle || '';
  document.getElementById('setRemoveAnswered').checked = !!state.settings.removeAnsweredFromWheel;
  document.getElementById('setIncludeSpecialWedges').checked = !!state.settings.includeSpecialWedges;
  document.getElementById('setAutoStartTimer').checked = !!state.settings.autoStartTimer;
  document.getElementById('setSpinDuration').value = state.settings.spinDuration || 5;
  const sbUrlEl = document.getElementById('setSupabaseUrl');
  const sbKeyEl = document.getElementById('setSupabaseAnonKey');
  if (sbUrlEl) sbUrlEl.value = state.settings.supabaseUrl || 'https://iyraeklycbsestmpoajf.supabase.co';
  if (sbKeyEl) sbKeyEl.value = state.settings.supabaseAnonKey || '';
}

function loadQuestionIntoForm(q) {
  document.getElementById('questionFormHeading').textContent = '✏ Edit Question';
  document.getElementById('editQuestionId').value = q.id;
  document.getElementById('qFormType').value = q.type;
  document.getElementById('qFormCategory').value = q.category;
  document.getElementById('qFormPoints').value = q.points;
  document.getElementById('qFormTimer').value = q.timer || 30;
  document.getElementById('qFormPrompt').value = q.prompt;
  document.getElementById('qFormReference').value = q.reference || '';

  toggleQuestionFormTypeFields();

  if (q.type === 'mcq') {
    for (let i = 0; i < 4; i++) {
      document.getElementById(`qFormOpt${i}`).value = (q.options && q.options[i]) || '';
    }
    const radio = document.querySelector(`input[name="qFormCorrectIndex"][value="${q.correctIndex || 0}"]`);
    if (radio) radio.checked = true;
  } else {
    document.getElementById('qFormShortAnswer').value = q.answer || '';
  }

  document.getElementById('btnCancelEditQuestion').style.display = 'inline-flex';
  document.getElementById('questionForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetQuestionForm() {
  document.getElementById('questionFormHeading').textContent = '➕ Add New Question';
  document.getElementById('editQuestionId').value = '';
  document.getElementById('qFormPrompt').value = '';
  document.getElementById('qFormReference').value = '';
  document.getElementById('qFormShortAnswer').value = '';
  for (let i = 0; i < 4; i++) {
    document.getElementById(`qFormOpt${i}`).value = '';
  }
  const radio0 = document.querySelector('input[name="qFormCorrectIndex"][value="0"]');
  if (radio0) radio0.checked = true;
  document.getElementById('btnCancelEditQuestion').style.display = 'none';
  toggleQuestionFormTypeFields();
}

function toggleQuestionFormTypeFields() {
  const type = document.getElementById('qFormType').value;
  document.getElementById('qFormMcqFields').style.display = type === 'mcq' ? 'flex' : 'none';
  document.getElementById('qFormShortFields').style.display = type === 'short' ? 'flex' : 'none';
}

function loadContenderIntoForm(c) {
  document.getElementById('contenderFormHeading').textContent = '✏ Edit Contender / Team';
  document.getElementById('editContenderId').value = c.id;
  document.getElementById('cFormName').value = c.name;
  document.getElementById('cFormGroup').value = c.group || '';
  document.getElementById('cFormScore').value = c.score || 0;
  document.getElementById('cFormColor').value = c.color || '#e61919';
  document.getElementById('btnCancelEditContender').style.display = 'inline-flex';
  document.getElementById('contenderForm')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetContenderForm() {
  document.getElementById('contenderFormHeading').textContent = '👤 Add Contender / Team';
  document.getElementById('editContenderId').value = '';
  document.getElementById('cFormName').value = '';
  document.getElementById('cFormGroup').value = '';
  document.getElementById('cFormScore').value = 0;
  document.getElementById('btnCancelEditContender').style.display = 'none';
}

// ==========================================
// PODIUM MODAL & CONFETTI ENGINE
// ==========================================
function openPodiumModal() {
  const modal = document.getElementById('podiumModalBackdrop');
  if (!modal) return;
  modal.classList.add('open');

  const sorted = [...state.contenders].sort((a, b) => b.score - a.score);
  const first = sorted[0];
  const second = sorted[1];
  const third = sorted[2];

  const stageEl = document.getElementById('podiumStageContainer');
  stageEl.innerHTML = '';

  const buildPillar = (c, place, trophy) => {
    if (!c) return '';
    return `
      <div class="podium-column podium-${place}">
        <div class="podium-avatar">${trophy}</div>
        <div class="podium-name">${escapeHtml(c.name)}</div>
        <div class="podium-score">${c.score} Marks</div>
        <div class="podium-pillar">${place}${place === 1 ? 'st' : place === 2 ? 'nd' : 'rd'}</div>
      </div>
    `;
  };

  stageEl.innerHTML =
    buildPillar(second, 2, '🥈') +
    buildPillar(first, 1, '👑') +
    buildPillar(third, 3, '🥉');

  const fullEl = document.getElementById('podiumFullStandings');
  fullEl.innerHTML = '';
  sorted.slice(3).forEach((c, idx) => {
    const row = document.createElement('div');
    row.style.cssText =
      'display:flex; justify-content:space-between; padding:0.5rem 0.85rem; background:rgba(255,255,255,0.06); border-radius:8px; font-weight:700;';
    row.innerHTML = `<span>#${idx + 4} ${escapeHtml(c.name)}</span><span style="color:var(--gold-bright);">${c.score} Marks</span>`;
    fullEl.appendChild(row);
  });

  sound.playFanfare();
  launchConfetti(130);
}

// Canvas Confetti Celebration
let confettiParticles = [];
let confettiAnimId = null;

function launchConfetti(count = 90) {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#e61919', '#fbbf24', '#fef08a', '#10b981', '#ffffff', '#8b5cf6'];

  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: window.innerWidth * (0.2 + Math.random() * 0.6),
      y: window.innerHeight * 0.35,
      vx: (Math.random() - 0.5) * 16,
      vy: -(Math.random() * 14 + 6),
      size: Math.random() * 8 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      alpha: 1
    });
  }

  if (!confettiAnimId) {
    animateConfetti();
  }
}

function animateConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confettiParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.38;
    p.rot += p.vRot;
    p.alpha -= 0.008;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    ctx.restore();
  });

  confettiParticles = confettiParticles.filter((p) => p.alpha > 0 && p.y < canvas.height + 30);

  if (confettiParticles.length > 0) {
    confettiAnimId = requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiAnimId = null;
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderAll() {
  renderBrandingAndHeader();
  renderCategoryFilterOptions();
  renderContenders();
  renderWheelStatsAndTracker();
  renderMultiplierBanner();
  drawWheel();
}

// ==========================================
// WIRE UP EVENT LISTENERS
// ==========================================
function initEvents() {
  const spinControls = ['btnSpinMain', 'wheelCenterSpinBtn', 'wheelCanvas'];
  spinControls.forEach((id) => {
    const control = document.getElementById(id);
    if (!control) return;
    control.addEventListener('click', spinWheel);
  });

  // Some mobile browsers/webviews omit the compatibility click after touch.
  // Forward a short, stationary touch to the normal click handlers and suppress
  // the browser's follow-up click when it does emit one.
  let touchStart = null;
  let lastForwardedTouch = null;
  let lastForwardedTouchAt = 0;
  document.addEventListener('touchstart', (event) => {
    const touch = event.changedTouches?.[0];
    if (!touch) return;
    touchStart = { x: touch.clientX, y: touch.clientY, target: event.target };
  }, { capture: true, passive: true });
  document.addEventListener('touchend', (event) => {
    const touch = event.changedTouches?.[0];
    if (!touch || !touchStart) return;
    const start = touchStart;
    touchStart = null;
    if (Math.hypot(touch.clientX - start.x, touch.clientY - start.y) > 12) return;

    const target = start.target instanceof Element
      ? start.target.closest('button, a, label, summary, canvas, [role="button"]')
      : null;
    if (!target || target.matches(':disabled') || target.getAttribute('aria-disabled') === 'true') return;

    lastForwardedTouch = target;
    lastForwardedTouchAt = Date.now();
    target.click();
    setTimeout(() => {
      if (Date.now() - lastForwardedTouchAt >= 900) lastForwardedTouch = null;
    }, 950);
  }, { capture: true, passive: true });
  document.addEventListener('click', (event) => {
    if (!event.isTrusted || !lastForwardedTouch) return;
    const clicked = event.target;
    if (Date.now() - lastForwardedTouchAt < 900 &&
        (clicked === lastForwardedTouch || lastForwardedTouch.contains(clicked))) {
      event.preventDefault();
      event.stopImmediatePropagation();
      lastForwardedTouch = null;
    }
  }, true);

  document.getElementById('btnCancelMultiplier').addEventListener('click', () => {
    state.activeMultiplier = 1;
    renderMultiplierBanner();
  });

  document.getElementById('btnNextTurnHeader').addEventListener('click', () => {
    advanceToNextContender();
    const c = getActiveContender();
    if (c) showToast(`🎯 Now on the Hot Seat: ${c.name}`);
  });

  document.getElementById('btnToggleSound').addEventListener('click', () => {
    state.settings.soundEnabled = !state.settings.soundEnabled;
    saveState();
    renderBrandingAndHeader();
  });

  document.getElementById('btnFullscreen').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  document.getElementById('categoryFilterSelect').addEventListener('change', (e) => {
    state.categoryFilter = e.target.value;
    renderWheelStatsAndTracker();
    drawWheel();
  });

  document.getElementById('typeFilterSelect').addEventListener('change', (e) => {
    state.typeFilter = e.target.value;
    renderWheelStatsAndTracker();
    drawWheel();
  });

  document.getElementById('btnResetAnsweredQuestions').addEventListener('click', () => {
    state.questions.forEach((q) => {
      q.answered = false;
    });
    saveState();
    renderAll();
    showToast('All taken questions restored onto the wheel!');
  });

  document.getElementById('btnTimerToggle').addEventListener('click', toggleQuestionTimer);
  document.getElementById('btnTimerReset').addEventListener('click', () => {
    const q = state.questions.find((item) => item.id === state.activeQuestionId);
    resetQuestionTimer(q?.timer || 30, false);
  });

  document.getElementById('btnRevealAnswer').addEventListener('click', revealCurrentAnswer);
  document.getElementById('btnCloseQuestionBox').addEventListener('click', closeQuestionBox);

  document.getElementById('btnScoreFull').addEventListener('click', () => awardPointsForCurrentQuestion(1));
  document.getElementById('btnScoreHalf').addEventListener('click', () => awardPointsForCurrentQuestion(0.5));
  document.getElementById('btnScoreWrong').addEventListener('click', () => awardPointsForCurrentQuestion(0));
  document.getElementById('btnPassBonus').addEventListener('click', passQuestionToBonus);
  document.getElementById('btnMarkCompleteNext').addEventListener('click', markCompleteAndNext);

  document.getElementById('btnSortContenders').addEventListener('click', () => {
    state.settings.sortContendersByScore = !state.settings.sortContendersByScore;
    saveState();
    renderContenders();
  });

  document.getElementById('btnQuickAddContender').addEventListener('click', () => {
    requestAdminAccess('tabContenders');
  });

  document.getElementById('btnOpenPodium').addEventListener('click', openPodiumModal);
  document.getElementById('btnClosePodium').addEventListener('click', () => {
    document.getElementById('podiumModalBackdrop').classList.remove('open');
  });
  document.getElementById('btnFireConfettiAgain').addEventListener('click', () => {
    sound.playFanfare();
    launchConfetti(130);
  });

  document.getElementById('btnOpenAdmin').addEventListener('click', () => requestAdminAccess('tabQuestions'));
  document.getElementById('btnCloseAdmin').addEventListener('click', () => {
    document.getElementById('adminModalBackdrop').classList.remove('open');
    adminAccessGranted = false;
  });
  document.getElementById('btnCancelAdminAccess').addEventListener('click', closeAdminPasswordModal);
  document.getElementById('adminPasswordForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const passwordInput = document.getElementById('adminPasswordInput');
    if (passwordInput.value !== ADMIN_ACCESS_PASSWORD) {
      document.getElementById('adminPasswordError').textContent = 'That password is not correct. Try again.';
      passwordInput.select();
      return;
    }
    adminAccessGranted = true;
    closeAdminPasswordModal();
    openAdminModal(pendingAdminTab);
  });

  document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchAdminTab(btn.dataset.tab);
    });
  });

  document.getElementById('qFormType').addEventListener('change', toggleQuestionFormTypeFields);
  document.getElementById('btnCancelEditQuestion').addEventListener('click', resetQuestionForm);
  document.getElementById('adminSearchQuestions').addEventListener('input', renderAdminPortal);

  document.getElementById('questionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('editQuestionId').value;
    const type = document.getElementById('qFormType').value;
    const category = document.getElementById('qFormCategory').value.trim() || 'Book of Daniel';
    const points = Math.max(1, Number(document.getElementById('qFormPoints').value) || 10);
    const timer = Math.max(5, Number(document.getElementById('qFormTimer').value) || 30);
    const prompt = document.getElementById('qFormPrompt').value.trim();
    const reference = document.getElementById('qFormReference').value.trim();

    if (!prompt) return;

    let options = [];
    let correctIndex = 0;
    let answer = '';

    if (type === 'mcq') {
      options = [
        document.getElementById('qFormOpt0').value.trim() || 'Option A',
        document.getElementById('qFormOpt1').value.trim() || 'Option B',
        document.getElementById('qFormOpt2').value.trim() || 'Option C',
        document.getElementById('qFormOpt3').value.trim() || 'Option D'
      ];
      const checkedRadio = document.querySelector('input[name="qFormCorrectIndex"]:checked');
      correctIndex = checkedRadio ? Number(checkedRadio.value) : 0;
      answer = options[correctIndex];
    } else {
      answer = document.getElementById('qFormShortAnswer').value.trim() || 'Host Verified Answer';
    }

    if (editId) {
      const existing = state.questions.find((q) => q.id === editId);
      if (existing) {
        existing.type = type;
        existing.category = category;
        existing.points = points;
        existing.timer = timer;
        existing.prompt = prompt;
        existing.options = options;
        existing.correctIndex = correctIndex;
        existing.answer = answer;
        existing.reference = reference;
        showToast('Question updated!');
      }
    } else {
      state.questions.push({
        id: 'q_' + Date.now(),
        type,
        category,
        points,
        timer,
        prompt,
        options,
        correctIndex,
        answer,
        reference,
        answered: false
      });
      showToast('New question added to the wheel!');
    }

    saveState();
    resetQuestionForm();
    renderAll();
    renderAdminPortal();
  });

  document.getElementById('btnExportQuestions').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.questions, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dlso-benin-20-youth-discussion-questions.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('inputImportQuestions').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (Array.isArray(imported) && imported.length > 0) {
          state.questions = imported;
          saveState();
          renderAll();
          renderAdminPortal();
          showToast(`Imported ${imported.length} questions successfully!`);
        } else {
          showToast('Invalid JSON question array.');
        }
      } catch (err) {
        showToast('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('btnResetDefaultQuestions').addEventListener('click', () => {
    state.questions = cloneData(DEFAULT_QUESTIONS);
    saveState();
    renderAll();
    renderAdminPortal();
    showToast(`Loaded all ${state.questions.length} default discussion questions!`);
  });

  document.getElementById('btnCancelEditContender').addEventListener('click', resetContenderForm);
  document.getElementById('contenderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const editId = document.getElementById('editContenderId').value;
    const name = document.getElementById('cFormName').value.trim();
    const group = document.getElementById('cFormGroup').value.trim();
    const score = Number(document.getElementById('cFormScore').value) || 0;
    const color = document.getElementById('cFormColor').value || '#e61919';

    if (!name) return;

    if (editId) {
      const existing = state.contenders.find((c) => c.id === editId);
      if (existing) {
        existing.name = name;
        existing.group = group;
        existing.score = score;
        existing.color = color;
        showToast('Contender updated!');
      }
    } else {
      const newC = {
        id: 'c_' + Date.now(),
        name,
        group,
        score,
        answeredCount: 0,
        color
      };
      state.contenders.push(newC);
      if (!state.activeContenderId) state.activeContenderId = newC.id;
      showToast(`Added contender: ${name}`);
    }

    saveState();
    resetContenderForm();
    renderAll();
    renderAdminPortal();
  });

  document.getElementById('btnResetAllScores').addEventListener('click', () => {
    state.contenders.forEach((c) => {
      c.score = 0;
      c.answeredCount = 0;
    });
    saveState();
    renderAll();
    renderAdminPortal();
    showToast('All contender scores reset to 0.');
  });

  document.getElementById('btnResetGameProgress').addEventListener('click', resetGameProgress);

  document.getElementById('settingsForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings.orgName = document.getElementById('setOrgName').value.trim() || 'CHRISTIAN BIBLE QUIZ';
    state.settings.gameTitle = document.getElementById('setGameTitle').value.trim() || 'BIBLE QUIZ STAR SEARCH 66';
    state.settings.gameSubtitle = document.getElementById('setGameSubtitle').value.trim();
    saveState();
    renderAll();
    showToast('Branding & event details saved!');
  });

  ['setRemoveAnswered', 'setIncludeSpecialWedges', 'setAutoStartTimer', 'setSpinDuration'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      state.settings.removeAnsweredFromWheel = document.getElementById('setRemoveAnswered').checked;
      state.settings.includeSpecialWedges = document.getElementById('setIncludeSpecialWedges').checked;
      state.settings.autoStartTimer = document.getElementById('setAutoStartTimer').checked;
      state.settings.spinDuration = Math.max(2, Number(document.getElementById('setSpinDuration').value) || 5);
      saveState();
      renderAll();
    });
  });

  document.getElementById('setLogoUpload').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.settings.customLogoDataUrl = reader.result;
      saveState();
      renderBrandingAndHeader();
      showToast('Custom logo uploaded!');
    };
    reader.readAsDataURL(file);
  });

  document.getElementById('btnResetLogoDefault').addEventListener('click', () => {
    state.settings.customLogoDataUrl = '';
    saveState();
    location.reload();
  });

  const btnSaveSb = document.getElementById('btnSaveSupabaseKey');
  if (btnSaveSb) {
    btnSaveSb.addEventListener('click', async () => {
      state.settings.supabaseUrl =
        document.getElementById('setSupabaseUrl').value.trim() || 'https://iyraeklycbsestmpoajf.supabase.co';
      state.settings.supabaseAnonKey = document.getElementById('setSupabaseAnonKey').value.trim();
      saveState();
      await syncFromSupabaseCloud();
      showToast('☁️ Supabase cloud connection updated!');
    });
  }

  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (document.getElementById('adminModalBackdrop').classList.contains('open')) return;

    if (e.code === 'Space') {
      e.preventDefault();
      spinWheel();
    } else if (e.key === 'r' || e.key === 'R') {
      if (state.activeQuestionId) revealCurrentAnswer();
    } else if (e.key === 't' || e.key === 'T') {
      if (state.activeQuestionId) toggleQuestionTimer();
    } else if (e.key === 'n' || e.key === 'N') {
      advanceToNextContender();
      const c = getActiveContender();
      if (c) showToast(`🎯 Now on the Hot Seat: ${c.name}`);
    }
  });
}

function requestAdminAccess(tabId = 'tabQuestions') {
  pendingAdminTab = tabId;
  if (adminAccessGranted) {
    openAdminModal(tabId);
    return;
  }
  document.getElementById('adminPasswordInput').value = '';
  document.getElementById('adminPasswordError').textContent = '';
  document.getElementById('adminPasswordBackdrop').classList.add('open');
  document.getElementById('adminPasswordInput').focus();
}

function closeAdminPasswordModal() {
  document.getElementById('adminPasswordBackdrop').classList.remove('open');
  document.getElementById('adminPasswordInput').value = '';
  document.getElementById('adminPasswordError').textContent = '';
}

function resetGameProgress() {
  const confirmed = window.confirm(
    'Reset all scores to 0 and restore every question to unanswered? This also closes the current question and clears the active bonus.'
  );
  if (!confirmed) return;

  if (wheelAnimationFrameId !== null) {
    cancelAnimationFrame(wheelAnimationFrameId);
    wheelAnimationFrameId = null;
  }
  state.isSpinning = false;
  state.questions.forEach((question) => { question.answered = false; });
  state.contenders.forEach((contender) => {
    contender.score = 0;
    contender.answeredCount = 0;
  });
  state.activeContenderId = state.contenders[0]?.id || null;
  state.activeMultiplier = 1;
  state.categoryFilter = 'ALL';
  state.typeFilter = 'ALL';
  state.wheelAngle = 0;

  closeQuestionBox();
  resetQuestionTimer(30, false);
  document.getElementById('categoryFilterSelect').value = 'ALL';
  document.getElementById('typeFilterSelect').value = 'ALL';
  document.getElementById('wheelContainer').classList.remove('spinning');
  document.getElementById('wheelCenterSpinBtn').disabled = false;
  document.getElementById('btnSpinMain').disabled = false;
  document.getElementById('wheelPointer').classList.remove('tick-bounce');

  saveState();
  renderAll();
  renderAdminPortal();
  showToast('Game progress reset: scores are 0 and all questions are available.');
}

function openAdminModal(tabId = 'tabQuestions') {
  renderAdminPortal();
  switchAdminTab(tabId);
  document.getElementById('adminModalBackdrop').classList.add('open');
}

function switchAdminTab(tabId) {
  document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });
  document.querySelectorAll('.admin-tab-pane').forEach((pane) => {
    pane.classList.toggle('active', pane.id === tabId);
  });
}

// Initialize App on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initEvents();
  renderAll();
});
