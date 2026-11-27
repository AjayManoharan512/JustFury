// Built-in guidance for common criminal and civil problems, used by the local
// sample responder in mockData.js. Every text is a pair: [English, Tamil].
// The content is general information and still needs review by a lawyer and
// a native Tamil speaker. No legal sections are cited here on purpose.

// Questions asked for problems that are reported to the police.
export const criminalQuestions = [
  { field: 'when_where', input: 'text', prompt: ['When and where did this happen?', 'இது எப்போது, எங்கே நடந்தது?'] },
  {
    field: 'evidence',
    input: 'single_choice',
    prompt: ['What proof do you have so far?', 'இதுவரை உங்களிடம் என்ன ஆதாரம் உள்ளது?'],
    options: [
      ['Messages or screenshots', 'செய்திகள் அல்லது திரைப்பிடிப்புகள்'],
      ['Photos or videos', 'புகைப்படங்கள் அல்லது வீடியோக்கள்'],
      ['Documents or bills', 'ஆவணங்கள் அல்லது ரசீதுகள்'],
      ['Witnesses', 'சாட்சிகள்'],
      ['Nothing yet', 'இன்னும் எதுவும் இல்லை']
    ]
  },
  {
    field: 'immediate_danger',
    input: 'yes_no',
    prompt: ['Do you feel in immediate danger right now?', 'இப்போது உடனடி ஆபத்தில் இருப்பதாக உணர்கிறீர்களா?'],
    options: [['Yes', 'ஆம்'], ['No', 'இல்லை']]
  }
]

// Questions asked for disputes that are usually settled by notice, forum or court.
export const civilQuestions = [
  { field: 'amount_since', input: 'text', prompt: ['What amount or item is involved, and since when?', 'எவ்வளவு தொகை அல்லது எந்தப் பொருள் தொடர்புடையது, எப்போதிலிருந்து?'] },
  {
    field: 'written_proof',
    input: 'yes_no',
    prompt: ['Do you have an agreement, bill or other written proof?', 'ஒப்பந்தம், ரசீது அல்லது வேறு எழுத்துப்பூர்வ ஆதாரம் உங்களிடம் உள்ளதா?'],
    options: [['Yes', 'ஆம்'], ['No', 'இல்லை']]
  },
  {
    field: 'asked_in_writing',
    input: 'yes_no',
    prompt: ['Have you already asked the other side in writing to fix this?', 'இதைச் சரிசெய்யுமாறு எதிர்த்தரப்பிடம் ஏற்கனவே எழுத்துப்பூர்வமாகக் கேட்டுள்ளீர்களா?'],
    options: [['Yes', 'ஆம்'], ['No', 'இல்லை']]
  }
]

export const sharedText = {
  moreQuestion: ['Thanks for sharing. I have one more question.', 'பகிர்ந்ததற்கு நன்றி. இன்னும் ஒரு கேள்வி உள்ளது.'],
  chooseCategory: ['I want to be sure I understand. Which of these is closest to your problem?', 'சரியாகப் புரிந்துகொள்ள விரும்புகிறேன். இவற்றில் எது உங்கள் பிரச்சினைக்கு மிக நெருக்கமானது?'],
  somethingElse: ['Something else', 'வேறு ஏதாவது'],
  notCovered: ['This needs a closer look than this guide can give. A local lawyer or the District Legal Services Authority can help.', 'இந்த வழிகாட்டியால் தர முடிவதை விட இதற்குக் கூடுதல் கவனம் தேவை. உள்ளூர் வழக்கறிஞர் அல்லது மாவட்ட சட்டப் பணிகள் ஆணையம் உதவலாம்.'],
  notCoveredReason: ['This situation does not match the topics in this guide.', 'இந்தச் சூழ்நிலை இந்த வழிகாட்டியில் உள்ள தலைப்புகளுடன் பொருந்தவில்லை.'],
  lawyerReason: ['A lawyer can review the details and explain your options.', 'வழக்கறிஞர் விவரங்களைப் பார்த்து உங்கள் வழிகளை விளக்க முடியும்.'],
  whatHappened: ['What happened:', 'நடந்தது:'],
  whenWhere: ['When and where:', 'எப்போது, எங்கே:'],
  amountSince: ['Amount or item, and since when:', 'தொகை அல்லது பொருள், எப்போதிலிருந்து:'],
  policeDraft: [
    'To\nThe Station House Officer\n[Police Station]\n\nSubject: {subject}\n\nI, [Your name], wish to report the following. {body}\n\n{details}\n\nI request you to record this complaint, give me an acknowledgement and take appropriate action.\n\nName: [Your name]\nDate: [Date]',
    'பெறுநர்\nநிலைய அதிகாரி அவர்கள்\n[Police Station]\n\nபொருள்: {subject}\n\n[Your name] ஆகிய நான் பின்வருவதைப் புகாராக அளிக்கிறேன். {body}\n\n{details}\n\nஇந்தப் புகாரைப் பதிவு செய்து, ஒப்புகைச் சீட்டு வழங்கி, தகுந்த நடவடிக்கை எடுக்குமாறு கேட்டுக்கொள்கிறேன்.\n\nபெயர்: [Your name]\nதேதி: [Date]'
  ],
  noticeDraft: [
    'To\n{recipient}\n\nSubject: {subject}\n\nI, [Your name], am writing about the following. {body}\n\n{details}\n\nPlease resolve this within 15 days of receiving this letter. I am keeping a copy of this letter and of my records.\n\nName: [Your name]\nDate: [Date]',
    'பெறுநர்\n{recipient}\n\nபொருள்: {subject}\n\n[Your name] ஆகிய நான் பின்வருவது குறித்து எழுதுகிறேன். {body}\n\n{details}\n\nஇந்தக் கடிதம் கிடைத்த 15 நாட்களுக்குள் இதற்குத் தீர்வு காணுமாறு கேட்டுக்கொள்கிறேன். இந்தக் கடிதத்தின் நகலையும் என் ஆவணங்களையும் நான் வைத்திருக்கிறேன்.\n\nபெயர்: [Your name]\nதேதி: [Date]'
  ]
}

// Each topic on the welcome screen leads to one or more scenarios below.
// When the description does not say which one, the first scenario of the topic is used.
export const scenarios = [
  {
    id: 'online-harassment',
    topic: 'cyber',
    kind: 'criminal',
    helplines: ['112', '1930', '181'],
    keywords: /stalk|harass|keeps? (messaging|calling|texting)|blackmail|morph|fake (profile|account)|instagram|whatsapp|facebook|cyber|my photos?|தொந்தரவு|பின்தொடர்|மிரட்ட|இணைய|ஆன்லைன்|செய்தி அனுப்ப|புகைப்பட|போலி கணக்கு/i,
    name: ['Online harassment, stalking or threats', 'இணையத்தில் தொந்தரவு, பின்தொடர்தல் அல்லது மிரட்டல்'],
    message: ['Repeated unwanted contact, threats or sharing of your photos online can be reported. The next steps depend on your situation.', 'விரும்பாத தொடர்ச்சியான தொடர்பு, மிரட்டல் அல்லது உங்கள் புகைப்படங்களை இணையத்தில் பகிர்வது பற்றிப் புகார் அளிக்கலாம். அடுத்த படிகள் உங்கள் சூழ்நிலையைப் பொறுத்தது.'],
    actions: [
      ['Save messages, profile links, dates and screenshots.', 'செய்திகள், சுயவிவர இணைப்புகள், தேதிகள், திரைப்பிடிப்புகளைச் சேமித்து வையுங்கள்.'],
      ['Report and block the account on the platform if it is safe to do so.', 'பாதுகாப்பாக இருந்தால், அந்தக் கணக்கைத் தளத்தில் புகார் செய்து தடுத்து விடுங்கள்.'],
      ['Report it on the national cyber crime portal (cybercrime.gov.in) or call 1930.', 'தேசிய இணையக் குற்றப் புகார் தளத்தில் (cybercrime.gov.in) புகார் செய்யுங்கள் அல்லது 1930-ஐ அழையுங்கள்.']
    ],
    avoid: [
      ['Do not delete original messages or files.', 'அசல் செய்திகளையோ கோப்புகளையோ அழிக்காதீர்கள்.'],
      ['Do not meet or confront the person if you feel unsafe.', 'பாதுகாப்பில்லை என்று உணர்ந்தால் அந்த நபரைச் சந்திக்கவோ எதிர்கொள்ளவோ வேண்டாம்.']
    ],
    evidence: [
      ['Screenshots with dates visible', 'தேதி தெரியும் திரைப்பிடிப்புகள்'],
      ['Profile links, usernames and platform details', 'சுயவிவர இணைப்புகள், பயனர்பெயர்கள், தள விவரங்கள்'],
      ['A dated timeline of contact or threats', 'தொடர்பு அல்லது மிரட்டல்களின் தேதியிட்ட காலவரிசை'],
      ['Copies of reports made to the platform', 'தளத்திற்கு அளித்த புகார்களின் நகல்கள்']
    ],
    subject: ['Complaint about online harassment', 'இணையத் தொந்தரவு பற்றிய புகார்'],
    body: ['I am facing repeated unwanted contact, monitoring or threats online, which continued after I made clear it was unwanted.', 'வேண்டாம் என்று தெளிவாகச் சொன்ன பிறகும், இணையத்தில் தொடர்ச்சியான தொடர்பு, கண்காணிப்பு அல்லது மிரட்டலை எதிர்கொள்கிறேன்.']
  },
  {
    id: 'cyber-fraud',
    topic: 'cyber',
    kind: 'criminal',
    helplines: ['1930', '112'],
    keywords: /otp|upi|scam|phishing|hack|fraud call|online fraud|bank fraud|money (was )?(taken|debited|stolen)|lottery|kyc|மோசடி|ஓடிபி|வங்கிக் கணக்கு|பணம் எடுக்கப்பட்ட|ஹேக்|லிங்க்/i,
    name: ['Online or bank fraud (money taken from my account)', 'இணைய அல்லது வங்கி மோசடி (என் கணக்கிலிருந்து பணம் எடுக்கப்பட்டது)'],
    message: ['Money lost to an online, UPI, card or phone scam should be reported at once. Reporting quickly gives the best chance of freezing the money.', 'இணையம், UPI, அட்டை அல்லது தொலைபேசி மோசடியில் இழந்த பணம் பற்றி உடனே புகார் செய்ய வேண்டும். விரைவாகப் புகார் செய்தால் பணத்தை முடக்க அதிக வாய்ப்பு உண்டு.'],
    actions: [
      ['Call 1930 now and report the fraud; note the reference number you are given.', 'இப்போதே 1930-ஐ அழைத்து மோசடியைப் புகார் செய்யுங்கள்; தரப்படும் குறிப்பு எண்ணைக் குறித்துக்கொள்ளுங்கள்.'],
      ['Tell your bank or payment app to block the card or account and dispute the transaction.', 'அட்டை அல்லது கணக்கை முடக்கி, பரிவர்த்தனையை மறுக்குமாறு உங்கள் வங்கி அல்லது பணம் செலுத்தும் செயலியிடம் சொல்லுங்கள்.'],
      ['File the complaint on cybercrime.gov.in and keep the acknowledgement.', 'cybercrime.gov.in தளத்தில் புகாரைப் பதிவு செய்து, ஒப்புகையை வைத்திருங்கள்.']
    ],
    avoid: [
      ['Do not share OTPs, PINs or passwords with anyone, including callers who say they are from the bank.', 'OTP, PIN, கடவுச்சொற்களை யாரிடமும் பகிராதீர்கள்; வங்கியிலிருந்து அழைப்பதாகச் சொல்பவர்களிடமும் கூட.'],
      ['Do not pay anyone who promises to recover the money for a fee.', 'கட்டணம் வாங்கிப் பணத்தை மீட்டுத் தருவதாகச் சொல்பவர்களுக்குப் பணம் செலுத்தாதீர்கள்.']
    ],
    evidence: [
      ['Bank or UPI transaction IDs, dates and amounts', 'வங்கி அல்லது UPI பரிவர்த்தனை எண்கள், தேதிகள், தொகைகள்'],
      ['Bank statement showing the debit', 'பணம் கழிக்கப்பட்டதைக் காட்டும் வங்கி அறிக்கை'],
      ['Screenshots of messages, links, apps or caller numbers', 'செய்திகள், இணைப்புகள், செயலிகள் அல்லது அழைத்த எண்களின் திரைப்பிடிப்புகள்'],
      ['Reference number from 1930 or the bank', '1930 அல்லது வங்கி தந்த குறிப்பு எண்']
    ],
    subject: ['Complaint about online financial fraud', 'இணைய நிதி மோசடி பற்றிய புகார்'],
    body: ['Money was taken from me through an online, UPI, card or phone fraud without my informed consent.', 'இணையம், UPI, அட்டை அல்லது தொலைபேசி மோசடி மூலம் என் முழு ஒப்புதல் இல்லாமல் என்னிடமிருந்து பணம் பறிக்கப்பட்டது.']
  },
  {
    id: 'theft',
    topic: 'theft_fraud',
    kind: 'criminal',
    helplines: ['112'],
    keywords: /theft|stolen|stole|robb|burgl|snatch|pickpocket|lost (my )?(phone|wallet|bike)|break.?in|broke into|திருட|திருட்டு|கொள்ளை|பறித்|காணாமல் போன (போன்|பைக்|வண்டி)/i,
    name: ['Theft, robbery or burglary', 'திருட்டு, கொள்ளை அல்லது வீடு புகுந்து திருட்டு'],
    message: ['Theft, robbery and burglary are reported to the police. A prompt report also helps with insurance and with blocking stolen phones or cards.', 'திருட்டு, கொள்ளை, வீடு புகுந்து திருட்டு ஆகியவை காவல்துறையிடம் புகார் செய்யப்படும். விரைவான புகார், காப்பீட்டுக்கும் திருடப்பட்ட போன் அல்லது அட்டைகளை முடக்கவும் உதவும்.'],
    actions: [
      ['List what was taken, with value, serial or IMEI numbers where you have them.', 'எடுக்கப்பட்ட பொருட்களை, மதிப்பு, வரிசை எண் அல்லது IMEI எண்ணுடன் (இருந்தால்) பட்டியலிடுங்கள்.'],
      ['Block stolen SIM cards, bank cards and payment apps straight away.', 'திருடப்பட்ட சிம், வங்கி அட்டைகள், பணம் செலுத்தும் செயலிகளை உடனே முடக்குங்கள்.'],
      ['Report it at the police station for the place where it happened and ask for an acknowledgement.', 'சம்பவம் நடந்த இடத்திற்குரிய காவல் நிலையத்தில் புகார் செய்து, ஒப்புகைச் சீட்டைக் கேளுங்கள்.']
    ],
    avoid: [
      ['Do not disturb the place of a break-in before the police have seen it.', 'காவல்துறை பார்ப்பதற்கு முன், திருட்டு நடந்த இடத்தைக் கலைக்காதீர்கள்.'],
      ['Do not try to recover the property by force yourself.', 'பொருளை நீங்களே வலுக்கட்டாயமாக மீட்க முயற்சிக்காதீர்கள்.']
    ],
    evidence: [
      ['Bills, photos or serial numbers of the stolen items', 'திருடப்பட்ட பொருட்களின் ரசீதுகள், புகைப்படங்கள் அல்லது வரிசை எண்கள்'],
      ['CCTV footage or the names of nearby camera owners', 'சிசிடிவி பதிவு அல்லது அருகிலுள்ள கேமரா உரிமையாளர்களின் பெயர்கள்'],
      ['Names and phone numbers of witnesses', 'சாட்சிகளின் பெயர்களும் தொலைபேசி எண்களும்'],
      ['Photos of damage to locks, doors or vehicles', 'பூட்டு, கதவு அல்லது வாகனச் சேதத்தின் புகைப்படங்கள்']
    ],
    subject: ['Complaint about theft', 'திருட்டு பற்றிய புகார்'],
    body: ['My property was taken without my consent.', 'என் உடைமை என் ஒப்புதல் இல்லாமல் எடுக்கப்பட்டது.']
  },
  {
    id: 'cheating',
    topic: 'theft_fraud',
    kind: 'criminal',
    helplines: ['112', '15100'],
    keywords: /cheat|fraud|forg|fake (job|document|agent)|chit|ponzi|investment|misappropriat|ஏமாற்ற|ஏமாந்|மோசடி|போலி (வேலை|ஆவணம்)|சீட்டு|முதலீடு/i,
    name: ['Cheating, fraud or forgery', 'ஏமாற்றுதல், மோசடி அல்லது போலி ஆவணம்'],
    message: ['Being tricked into handing over money or property, or the use of forged documents, can be reported to the police. Some cases are also handled as money disputes.', 'ஏமாற்றிப் பணம் அல்லது சொத்தைப் பெறுவது, போலி ஆவணங்களைப் பயன்படுத்துவது ஆகியவற்றைக் காவல்துறையிடம் புகார் செய்யலாம். சில வழக்குகள் பணத் தகராறாகவும் கையாளப்படும்.'],
    actions: [
      ['Write down what was promised, by whom, when, and what you paid.', 'யார், எப்போது, என்ன வாக்குறுதி அளித்தார்கள், நீங்கள் எவ்வளவு செலுத்தினீர்கள் என்பதை எழுதி வையுங்கள்.'],
      ['Collect payment proof, agreements, receipts and messages in one place.', 'பணம் செலுத்திய சான்று, ஒப்பந்தங்கள், ரசீதுகள், செய்திகளை ஒரே இடத்தில் சேகரியுங்கள்.'],
      ['Give a written complaint at the police station; large frauds can go to the district crime branch.', 'காவல் நிலையத்தில் எழுத்துப்பூர்வப் புகார் அளியுங்கள்; பெரிய மோசடிகளை மாவட்டக் குற்றப்பிரிவுக்கு அனுப்பலாம்.']
    ],
    avoid: [
      ['Do not pay more money to "release" what you are owed.', 'உங்களுக்கு வர வேண்டியதை "விடுவிக்க" என்று மேலும் பணம் செலுத்தாதீர்கள்.'],
      ['Do not sign new papers without reading them or getting advice.', 'படிக்காமலோ ஆலோசனை பெறாமலோ புதிய ஆவணங்களில் கையெழுத்திடாதீர்கள்.']
    ],
    evidence: [
      ['Payment proof: bank transfers, receipts, cheques', 'பணம் செலுத்திய சான்று: வங்கிப் பரிமாற்றம், ரசீதுகள், காசோலைகள்'],
      ['Agreements, brochures, advertisements or forged documents', 'ஒப்பந்தங்கள், விளம்பரங்கள் அல்லது போலி ஆவணங்கள்'],
      ['Messages, emails and call records with the person', 'அந்த நபருடனான செய்திகள், மின்னஞ்சல்கள், அழைப்புப் பதிவுகள்'],
      ['Names of other people cheated in the same way', 'இதே முறையில் ஏமாற்றப்பட்ட மற்றவர்களின் பெயர்கள்']
    ],
    subject: ['Complaint about cheating', 'ஏமாற்றுதல் பற்றிய புகார்'],
    body: ['I was induced to hand over money or property by false promises or false documents.', 'பொய்யான வாக்குறுதிகள் அல்லது போலி ஆவணங்கள் மூலம் என்னிடமிருந்து பணம் அல்லது சொத்து பெறப்பட்டது.']
  },
  {
    id: 'assault',
    topic: 'violence',
    kind: 'criminal',
    helplines: ['112'],
    keywords: /assault|attack|beat|hit me|injured me|threat|intimidat|kill|knife|weapon|தாக்க|அடித்|காயம்|மிரட்ட|கொலை|சண்டை/i,
    name: ['Assault, injury or threats', 'தாக்குதல், காயம் அல்லது மிரட்டல்'],
    message: ['Physical attacks and serious threats can be reported to the police. Your safety and medical care come first.', 'உடல்ரீதியான தாக்குதல்களையும் கடுமையான மிரட்டல்களையும் காவல்துறையிடம் புகார் செய்யலாம். உங்கள் பாதுகாப்பும் மருத்துவ உதவியும் முதன்மையானவை.'],
    actions: [
      ['Get to a safe place and call 112 if the danger continues.', 'பாதுகாப்பான இடத்திற்குச் செல்லுங்கள்; ஆபத்து தொடர்ந்தால் 112-ஐ அழையுங்கள்.'],
      ['See a doctor, preferably at a government hospital, and keep the medical record.', 'மருத்துவரை, முடிந்தால் அரசு மருத்துவமனையில், பாருங்கள்; மருத்துவப் பதிவை வைத்திருங்கள்.'],
      ['Give a written complaint at the police station and ask for an acknowledgement.', 'காவல் நிலையத்தில் எழுத்துப்பூர்வப் புகார் அளித்து, ஒப்புகைச் சீட்டைக் கேளுங்கள்.']
    ],
    avoid: [
      ['Do not retaliate or go back to confront the person.', 'பதிலுக்குத் தாக்கவோ அந்த நபரை எதிர்கொள்ளத் திரும்பிச் செல்லவோ வேண்டாம்.'],
      ['Do not wash or throw away torn or stained clothing; it may be evidence.', 'கிழிந்த அல்லது கறை படிந்த உடைகளைத் துவைக்கவோ எறியவோ வேண்டாம்; அவை ஆதாரமாகலாம்.']
    ],
    evidence: [
      ['Medical report and photos of injuries', 'மருத்துவ அறிக்கையும் காயங்களின் புகைப்படங்களும்'],
      ['Names and phone numbers of witnesses', 'சாட்சிகளின் பெயர்களும் தொலைபேசி எண்களும்'],
      ['Threatening messages, calls or recordings', 'மிரட்டல் செய்திகள், அழைப்புகள் அல்லது பதிவுகள்'],
      ['CCTV footage of the place, if any', 'அந்த இடத்தின் சிசிடிவி பதிவு (இருந்தால்)']
    ],
    subject: ['Complaint about assault and threats', 'தாக்குதல் மற்றும் மிரட்டல் பற்றிய புகார்'],
    body: ['I was physically attacked or seriously threatened.', 'நான் உடல்ரீதியாகத் தாக்கப்பட்டேன் அல்லது கடுமையாக மிரட்டப்பட்டேன்.']
  },
  {
    id: 'domestic-violence',
    topic: 'violence',
    kind: 'criminal',
    helplines: ['112', '181'],
    keywords: /in.?laws|dowry|domestic|cruelty|husband.{0,30}(beat|hit|violen|abus|tortur)|family (member )?(beat|hit|abus)|மாமியார்|மாமனார்|வரதட்சணை|குடும்ப வன்முறை|வீட்டில் அடி/i,
    name: ['Violence or cruelty at home, or dowry demands', 'வீட்டில் வன்முறை அல்லது கொடுமை, அல்லது வரதட்சணைக் கோரிக்கை'],
    message: ['Violence, cruelty or dowry demands within the family can be reported, and a court can order protection, residence and maintenance. You do not have to leave your home to ask for help.', 'குடும்பத்திற்குள் நடக்கும் வன்முறை, கொடுமை அல்லது வரதட்சணைக் கோரிக்கை பற்றிப் புகார் செய்யலாம்; பாதுகாப்பு, வசிப்பிடம், பராமரிப்புத் தொகைக்கு நீதிமன்றம் உத்தரவிட முடியும். உதவி கேட்க நீங்கள் வீட்டை விட்டு வெளியேற வேண்டியதில்லை.'],
    actions: [
      ['If you are in danger, call 112 or the women helpline 181.', 'ஆபத்தில் இருந்தால் 112 அல்லது பெண்கள் உதவி எண் 181-ஐ அழையுங்கள்.'],
      ['Get medical care for injuries and keep the record.', 'காயங்களுக்கு மருத்துவ உதவி பெற்று, பதிவை வைத்திருங்கள்.'],
      ['Contact the Protection Officer, a One Stop Centre or the nearest all-women police station.', 'பாதுகாப்பு அலுவலர், ஒன் ஸ்டாப் மையம் அல்லது அருகிலுள்ள அனைத்து மகளிர் காவல் நிலையத்தைத் தொடர்புகொள்ளுங்கள்.']
    ],
    avoid: [
      ['Do not sign any settlement or blank paper under pressure.', 'அழுத்தத்தின் கீழ் எந்தச் சமரசத்திலும் அல்லது வெற்றுத் தாளிலும் கையெழுத்திடாதீர்கள்.'],
      ['Do not leave your identity papers, jewellery records or children\'s documents behind if you can take them safely.', 'பாதுகாப்பாக எடுக்க முடிந்தால், அடையாள ஆவணங்கள், நகைப் பதிவுகள், குழந்தைகளின் ஆவணங்களை விட்டுச் செல்லாதீர்கள்.']
    ],
    evidence: [
      ['Medical records and photos of injuries', 'மருத்துவப் பதிவுகளும் காயங்களின் புகைப்படங்களும்'],
      ['Messages, recordings or letters showing threats or demands', 'மிரட்டல் அல்லது கோரிக்கைகளைக் காட்டும் செய்திகள், பதிவுகள் அல்லது கடிதங்கள்'],
      ['Marriage proof and a list of gifts or money given', 'திருமணச் சான்று மற்றும் கொடுத்த பரிசுகள் அல்லது பணத்தின் பட்டியல்'],
      ['Names of relatives or neighbours who saw or heard it', 'பார்த்த அல்லது கேட்ட உறவினர்கள் அல்லது அண்டை வீட்டாரின் பெயர்கள்']
    ],
    subject: ['Complaint about violence and cruelty at home', 'வீட்டில் வன்முறை மற்றும் கொடுமை பற்றிய புகார்'],
    body: ['I am facing violence, cruelty or unlawful demands from a member of my household.', 'என் குடும்பத்தைச் சேர்ந்த ஒருவரிடமிருந்து வன்முறை, கொடுமை அல்லது சட்டவிரோதக் கோரிக்கைகளை எதிர்கொள்கிறேன்.']
  },
  {
    id: 'sexual-harassment',
    topic: 'women_child',
    kind: 'criminal',
    helplines: ['112', '181'],
    keywords: /sexual|molest|rape|grop|touch(ed|ing)? me|eve.?teas|harass(ed|ment)? at (work|office)|posh|obscene|பாலியல்|தொட்ட|சீண்ட|வன்புணர்|அலுவலகத்தில் தொந்தரவு|ஆபாச/i,
    name: ['Sexual harassment or assault', 'பாலியல் தொந்தரவு அல்லது தாக்குதல்'],
    message: ['Sexual harassment and assault can be reported to the police, and you can ask for a woman officer. Harassment at work can also go to the workplace Internal Committee.', 'பாலியல் தொந்தரவையும் தாக்குதலையும் காவல்துறையிடம் புகார் செய்யலாம்; பெண் அதிகாரியைக் கேட்கலாம். பணியிடத்தில் நடந்த தொந்தரவை பணியிட உள்ளகக் குழுவிடமும் கொண்டு செல்லலாம்.'],
    actions: [
      ['If you are in danger, call 112 or the women helpline 181.', 'ஆபத்தில் இருந்தால் 112 அல்லது பெண்கள் உதவி எண் 181-ஐ அழையுங்கள்.'],
      ['After an assault, go to a hospital as soon as you can; care is free and does not depend on a police complaint.', 'தாக்குதலுக்குப் பிறகு, முடிந்தவரை விரைவில் மருத்துவமனைக்குச் செல்லுங்கள்; சிகிச்சை இலவசம், காவல் புகாரைச் சார்ந்ததல்ல.'],
      ['Write down what happened, when, where and who was present while you remember it clearly.', 'என்ன, எப்போது, எங்கே நடந்தது, யார் இருந்தார்கள் என்பதைத் தெளிவாக நினைவிருக்கும்போதே எழுதி வையுங்கள்.']
    ],
    avoid: [
      ['After an assault, try not to bathe or wash the clothes before the medical examination.', 'தாக்குதலுக்குப் பிறகு, மருத்துவப் பரிசோதனைக்கு முன் குளிக்கவோ உடைகளைத் துவைக்கவோ வேண்டாம்.'],
      ['Do not let anyone pressure you into a private "compromise".', 'தனிப்பட்ட "சமரசத்திற்கு" யாரும் உங்களை வற்புறுத்த அனுமதிக்காதீர்கள்.']
    ],
    evidence: [
      ['Messages, emails, photos or recordings', 'செய்திகள், மின்னஞ்சல்கள், புகைப்படங்கள் அல்லது பதிவுகள்'],
      ['Medical report, if you were examined', 'மருத்துவ அறிக்கை (பரிசோதனை செய்திருந்தால்)'],
      ['Names of people who saw it or whom you told soon after', 'அதைப் பார்த்தவர்கள் அல்லது உடனே நீங்கள் சொன்னவர்களின் பெயர்கள்'],
      ['For workplace cases: your complaint to the employer and any reply', 'பணியிட வழக்குகளுக்கு: முதலாளியிடம் அளித்த புகாரும் கிடைத்த பதிலும்']
    ],
    subject: ['Complaint about sexual harassment', 'பாலியல் தொந்தரவு பற்றிய புகார்'],
    body: ['I was subjected to unwelcome sexual behaviour.', 'எனக்கு விருப்பமில்லாத பாலியல் நடத்தைக்கு நான் ஆளாக்கப்பட்டேன்.']
  },
  {
    id: 'child-safety',
    topic: 'women_child',
    kind: 'criminal',
    helplines: ['1098', '112'],
    keywords: /child|minor|குழந்தை|சிறுமி|சிறுவன்|மாணவ|பள்ளி|குழந்தைத் திருமணம்|குழந்தைத் தொழிலாளர்/i,
    name: ['A child is being harmed, abused or exploited', 'ஒரு குழந்தை துன்புறுத்தப்படுகிறது அல்லது சுரண்டப்படுகிறது'],
    message: ['Harm to a child, including abuse, child marriage and child labour, can be reported by anyone. The child\'s safety comes first and their identity is kept confidential.', 'குழந்தைக்கு இழைக்கப்படும் தீங்கு, துன்புறுத்தல், குழந்தைத் திருமணம், குழந்தைத் தொழிலாளர் முறை உட்பட, யார் வேண்டுமானாலும் புகார் செய்யலாம். குழந்தையின் பாதுகாப்பே முதன்மை; அடையாளம் ரகசியமாக வைக்கப்படும்.'],
    actions: [
      ['Call Childline 1098, or 112 if the child is in danger now.', 'சைல்டுலைன் 1098-ஐ அழையுங்கள்; குழந்தை இப்போது ஆபத்தில் இருந்தால் 112-ஐ அழையுங்கள்.'],
      ['Take the child to a safe adult and get medical care if needed.', 'குழந்தையைப் பாதுகாப்பான பெரியவரிடம் அழைத்துச் சென்று, தேவைப்பட்டால் மருத்துவ உதவி பெறுங்கள்.'],
      ['Report it to the police or the District Child Protection Unit.', 'காவல்துறை அல்லது மாவட்டக் குழந்தைப் பாதுகாப்புப் பிரிவிடம் புகார் செய்யுங்கள்.']
    ],
    avoid: [
      ['Do not question the child again and again; let trained officers do it.', 'குழந்தையைத் திரும்பத் திரும்பக் கேள்வி கேட்காதீர்கள்; பயிற்சி பெற்ற அதிகாரிகள் அதைச் செய்யட்டும்.'],
      ['Do not share the child\'s name or photo publicly or on social media.', 'குழந்தையின் பெயரையோ புகைப்படத்தையோ பொதுவிலோ சமூக ஊடகங்களிலோ பகிராதீர்கள்.']
    ],
    evidence: [
      ['What the child said, in their own words, with the date', 'குழந்தை சொன்னதை அதன் சொந்த வார்த்தைகளில், தேதியுடன்'],
      ['Medical records, if any', 'மருத்துவப் பதிவுகள் (இருந்தால்)'],
      ['Messages, photos or other material, without forwarding it to others', 'செய்திகள், புகைப்படங்கள் அல்லது பிற பொருட்கள்; அவற்றை மற்றவர்களுக்கு அனுப்பாமல்'],
      ['The child\'s age proof, such as a birth or school certificate', 'குழந்தையின் வயதுச் சான்று: பிறப்பு அல்லது பள்ளிச் சான்றிதழ்']
    ],
    subject: ['Complaint about harm to a child', 'குழந்தைக்கு இழைக்கப்பட்ட தீங்கு பற்றிய புகார்'],
    body: ['A child is being harmed, abused or exploited and needs protection.', 'ஒரு குழந்தை துன்புறுத்தப்படுகிறது அல்லது சுரண்டப்படுகிறது; அதற்குப் பாதுகாப்பு தேவை.']
  },
  {
    id: 'missing-person',
    topic: 'other',
    kind: 'criminal',
    helplines: ['112', '1098'],
    keywords: /missing|kidnap|abduct|ran away|not come home|காணவில்லை|காணாமல்|கடத்த|வீட்டுக்கு வரவில்லை/i,
    name: ['A person is missing or was taken away', 'ஒருவர் காணவில்லை அல்லது கடத்தப்பட்டார்'],
    message: ['A missing person can be reported to the police straight away. You do not need to wait 24 hours.', 'காணாமல் போனவரைப் பற்றி உடனே காவல்துறையிடம் புகார் செய்யலாம். 24 மணி நேரம் காத்திருக்கத் தேவையில்லை.'],
    actions: [
      ['Go to the nearest police station now with a recent photo.', 'சமீபத்திய புகைப்படத்துடன் இப்போதே அருகிலுள்ள காவல் நிலையத்திற்குச் செல்லுங்கள்.'],
      ['Give a description: age, height, clothing, phone number and where they were last seen.', 'விவரம் கொடுங்கள்: வயது, உயரம், உடை, தொலைபேசி எண், கடைசியாகப் பார்த்த இடம்.'],
      ['Call friends, relatives, hospitals and, for a child, Childline 1098.', 'நண்பர்கள், உறவினர்கள், மருத்துவமனைகளை அழையுங்கள்; குழந்தையாக இருந்தால் சைல்டுலைன் 1098-ஐ அழையுங்கள்.']
    ],
    avoid: [
      ['Do not pay anyone who demands money for information without telling the police.', 'தகவலுக்குப் பணம் கேட்பவர்களுக்குக் காவல்துறையிடம் சொல்லாமல் பணம் செலுத்தாதீர்கள்.']
    ],
    evidence: [
      ['A recent photo', 'சமீபத்திய புகைப்படம்'],
      ['Phone number, last known location and last messages', 'தொலைபேசி எண், கடைசியாக இருந்த இடம், கடைசிச் செய்திகள்'],
      ['Names and numbers of people they were with', 'அவருடன் இருந்தவர்களின் பெயர்களும் எண்களும்'],
      ['Identity documents and any medical needs', 'அடையாள ஆவணங்களும் மருத்துவத் தேவைகளும்']
    ],
    subject: ['Complaint about a missing person', 'காணாமல் போனவர் பற்றிய புகார்'],
    body: ['A person known to me is missing and I am worried for their safety.', 'எனக்குத் தெரிந்த ஒருவர் காணவில்லை; அவரது பாதுகாப்பு குறித்துக் கவலைப்படுகிறேன்.']
  },
  {
    id: 'road-accident',
    topic: 'other',
    kind: 'criminal',
    helplines: ['112', '15100'],
    keywords: /accident|injured in|hit and run|crash|collision|ran over|vehicle hit|விபத்து|மோதி|வண்டி இடித்/i,
    name: ['Road accident or injury compensation', 'சாலை விபத்து அல்லது காய இழப்பீடு'],
    message: ['A road accident with injury or death is reported to the police, and compensation can be claimed from the vehicle\'s insurer through the Motor Accident Claims Tribunal.', 'காயம் அல்லது உயிரிழப்பு ஏற்படுத்திய சாலை விபத்து காவல்துறையிடம் புகார் செய்யப்படும்; மோட்டார் விபத்து இழப்பீட்டுத் தீர்ப்பாயம் மூலம் வாகனக் காப்பீட்டாளரிடம் இழப்பீடு கோரலாம்.'],
    actions: [
      ['Get medical care first and keep every bill and report.', 'முதலில் மருத்துவ உதவி பெறுங்கள்; ஒவ்வொரு ரசீதையும் அறிக்கையையும் வைத்திருங்கள்.'],
      ['Note the vehicle number, the driver\'s details and the insurance details if you can.', 'முடிந்தால் வாகன எண், ஓட்டுநர் விவரங்கள், காப்பீட்டு விவரங்களைக் குறித்துக்கொள்ளுங்கள்.'],
      ['Report the accident at the police station for that area and ask for a copy of the report.', 'அந்தப் பகுதிக்குரிய காவல் நிலையத்தில் விபத்தைப் புகார் செய்து, அறிக்கையின் நகலைக் கேளுங்கள்.']
    ],
    avoid: [
      ['Do not sign a settlement or receipt from the other side or an insurer before getting advice.', 'ஆலோசனை பெறும் முன், எதிர்த்தரப்பு அல்லது காப்பீட்டாளர் தரும் சமரசம் அல்லது ரசீதில் கையெழுத்திடாதீர்கள்.']
    ],
    evidence: [
      ['Photos of the place, vehicles and injuries', 'இடம், வாகனங்கள், காயங்களின் புகைப்படங்கள்'],
      ['Vehicle number and insurance details', 'வாகன எண்ணும் காப்பீட்டு விவரங்களும்'],
      ['Hospital records and bills, and proof of lost income', 'மருத்துவமனைப் பதிவுகள், ரசீதுகள், வருமான இழப்புச் சான்று'],
      ['Names and phone numbers of witnesses', 'சாட்சிகளின் பெயர்களும் தொலைபேசி எண்களும்']
    ],
    subject: ['Complaint about a road accident', 'சாலை விபத்து பற்றிய புகார்'],
    body: ['A road accident caused injury or damage.', 'ஒரு சாலை விபத்து காயம் அல்லது சேதத்தை ஏற்படுத்தியது.']
  },
  {
    id: 'security-deposit',
    topic: 'money',
    kind: 'civil',
    helplines: ['15100'],
    keywords: /deposit|advance|landlord|house owner|rental|tenant|rent|vacat|முன்பணம்|அட்வான்ஸ்|டெபாசிட்|வாடகை|வீட்டு உரிமையாளர்|காலி செய்/i,
    name: ['Rent or deposit not returned', 'வாடகை அல்லது முன்பணம் திருப்பித் தரப்படவில்லை'],
    recipient: '[Landlord or Property Manager]',
    message: ['A dispute about a rental deposit or advance is usually a civil matter. Your agreement and local rent rules affect your options.', 'வாடகை முன்பணம் தொடர்பான பிரச்சினை பொதுவாக உரிமையியல் (சிவில்) விவகாரம். உங்கள் ஒப்பந்தமும் உள்ளூர் வாடகை விதிகளும் உங்களுக்குள்ள வழிகளைத் தீர்மானிக்கும்.'],
    actions: [
      ['Send a calm written request for the deposit with a clear date to reply by.', 'பதிலளிக்க வேண்டிய தெளிவான தேதியுடன், முன்பணத்தைக் கேட்டு அமைதியான எழுத்துப்பூர்வக் கோரிக்கை அனுப்புங்கள்.'],
      ['Keep proof that you handed back the keys and the condition of the house.', 'சாவிகளை ஒப்படைத்ததற்கும் வீட்டின் நிலைக்கும் ஆதாரம் வைத்திருங்கள்.'],
      ['If there is no reply, the Rent Authority, a lawyer or the District Legal Services Authority can take it further.', 'பதில் இல்லை என்றால், வாடகை அதிகார அமைப்பு, வழக்கறிஞர் அல்லது மாவட்ட சட்டப் பணிகள் ஆணையம் அடுத்த கட்டத்திற்கு உதவலாம்.']
    ],
    avoid: [
      ['Do not send threats or post private details publicly.', 'மிரட்டல்களை அனுப்பவோ தனிப்பட்ட விவரங்களைப் பொதுவில் பதிவிடவோ வேண்டாம்.']
    ],
    evidence: [
      ['Rental agreement and deposit terms', 'வாடகை ஒப்பந்தமும் முன்பண நிபந்தனைகளும்'],
      ['Bank transfer receipt or other payment proof', 'வங்கிப் பரிமாற்ற ரசீது அல்லது வேறு பணம் செலுத்திய சான்று'],
      ['Move-in and move-out photos', 'குடியேறியபோதும் காலி செய்தபோதும் எடுத்த புகைப்படங்கள்'],
      ['Messages about the deposit and key return', 'முன்பணம் மற்றும் சாவி ஒப்படைப்பு பற்றிய செய்திகள்']
    ],
    subject: ['Request for return of security deposit', 'முன்பணத்தைத் திருப்பித் தரக் கோரிக்கை'],
    body: ['I rented a property under an agreement and paid a security deposit. The tenancy has ended. Please return the outstanding deposit or give an itemised explanation with supporting documents for any deduction.', 'நான் ஒப்பந்தத்தின் கீழ் ஒரு சொத்தை வாடகைக்கு எடுத்து முன்பணம் செலுத்தினேன். வாடகைக் காலம் முடிந்துவிட்டது. நிலுவையிலுள்ள முன்பணத்தைத் திருப்பித் தரவும், அல்லது பிடித்தம் செய்யும் தொகைக்கு ஆதார ஆவணங்களுடன் விரிவான விளக்கம் அளிக்கவும்.']
  },
  {
    id: 'money-recovery',
    topic: 'money',
    kind: 'civil',
    helplines: ['15100'],
    keywords: /loan|lent|borrow|owes? me|repay|cheque|bounce|dishonou?r|debt|hand loan|கடன|கைமாற்று|திருப்பித் தரவில்லை|காசோலை|செக்|பணம் தர வேண்டும்/i,
    name: ['Someone owes me money or a cheque bounced', 'ஒருவர் எனக்குப் பணம் தர வேண்டும் அல்லது காசோலை திரும்பியது'],
    message: ['Recovering a loan or other money owed is usually a civil matter that starts with a written demand. A bounced cheque has its own procedure with strict time limits.', 'கடன் அல்லது வர வேண்டிய பணத்தை மீட்பது பொதுவாக உரிமையியல் (சிவில்) விவகாரம்; இது எழுத்துப்பூர்வக் கோரிக்கையுடன் தொடங்கும். திரும்பிய காசோலைக்குத் தனி நடைமுறையும் கடுமையான காலக்கெடுகளும் உள்ளன.'],
    actions: [
      ['Send a written demand stating the amount, how it arose and a date to pay by.', 'தொகை, அது எப்படி ஏற்பட்டது, செலுத்த வேண்டிய தேதி ஆகியவற்றைக் குறிப்பிட்டு எழுத்துப்பூர்வக் கோரிக்கை அனுப்புங்கள்.'],
      ['For a bounced cheque, see a lawyer at once: the legal notice is normally due within 30 days of the bank\'s return memo.', 'காசோலை திரும்பியிருந்தால் உடனே வழக்கறிஞரைப் பாருங்கள்: வங்கியின் திருப்புக் குறிப்பு கிடைத்த 30 நாட்களுக்குள் பொதுவாகச் சட்ட அறிவிப்பு அனுப்ப வேண்டும்.'],
      ['Ask about Lok Adalat or mediation through the District Legal Services Authority for a quicker settlement.', 'விரைவான தீர்வுக்கு, மாவட்ட சட்டப் பணிகள் ஆணையம் வழியாக லோக் அதாலத் அல்லது சமரச மையம் பற்றிக் கேளுங்கள்.']
    ],
    avoid: [
      ['Do not threaten, shame or use force to collect the money.', 'பணத்தை வசூலிக்க மிரட்டவோ அவமானப்படுத்தவோ வலுக்கட்டாயம் செய்யவோ வேண்டாம்.'],
      ['Do not let time pass; money claims have limitation periods.', 'காலம் கடத்தாதீர்கள்; பணக் கோரிக்கைகளுக்குக் காலவரம்பு உண்டு.']
    ],
    evidence: [
      ['Loan agreement, promissory note or written acknowledgement', 'கடன் ஒப்பந்தம், புரோநோட்டு அல்லது எழுத்துப்பூர்வ ஒப்புதல்'],
      ['Bank transfer proof or receipts', 'வங்கிப் பரிமாற்றச் சான்று அல்லது ரசீதுகள்'],
      ['The cheque and the bank\'s return memo, if a cheque bounced', 'காசோலை திரும்பியிருந்தால்: காசோலையும் வங்கியின் திருப்புக் குறிப்பும்'],
      ['Messages where the person admits the debt', 'அந்த நபர் கடனை ஒப்புக்கொள்ளும் செய்திகள்']
    ],
    subject: ['Demand for repayment of money owed', 'வர வேண்டிய பணத்தைத் திருப்பிச் செலுத்தக் கோரிக்கை'],
    body: ['You owe me money that has not been repaid despite my requests. Please pay the outstanding amount.', 'நான் பலமுறை கேட்டும் நீங்கள் எனக்குத் தர வேண்டிய பணம் திருப்பிச் செலுத்தப்படவில்லை. நிலுவைத் தொகையைச் செலுத்துமாறு கேட்டுக்கொள்கிறேன்.']
  },
  {
    id: 'consumer',
    topic: 'consumer',
    kind: 'civil',
    helplines: ['1915', '15100'],
    keywords: /product|defect|faulty|damaged|refund|warranty|seller|deliver|customer care|insurance claim|bank charge|hospital bill|பொருள்|பழுது|சேதம்|பணம் திரும்ப|உத்தரவாதம்|விற்பனையாளர்|ஆர்டர்|டெலிவரி|காப்பீடு/i,
    name: ['Problem with a product, service, bank or insurer', 'பொருள், சேவை, வங்கி அல்லது காப்பீட்டில் பிரச்சினை'],
    message: ['A faulty product, poor service or an unfair refusal to refund is a consumer matter. It starts with a written complaint to the business and can go to the Consumer Commission.', 'பழுதான பொருள், மோசமான சேவை அல்லது பணத்தைத் திருப்பித் தர நியாயமற்ற மறுப்பு ஆகியவை நுகர்வோர் விவகாரம். இது நிறுவனத்திற்கு எழுத்துப்பூர்வப் புகாருடன் தொடங்கி, நுகர்வோர் ஆணையம் வரை செல்லலாம்.'],
    actions: [
      ['Complain to the business in writing and ask for repair, replacement or refund by a clear date.', 'நிறுவனத்திடம் எழுத்துப்பூர்வமாகப் புகார் செய்து, தெளிவான தேதிக்குள் பழுதுநீக்கம், மாற்றுப் பொருள் அல்லது பணத்தைத் திரும்பக் கேளுங்கள்.'],
      ['Call the National Consumer Helpline 1915 to register the grievance.', 'குறையைப் பதிவு செய்ய தேசிய நுகர்வோர் உதவி எண் 1915-ஐ அழையுங்கள்.'],
      ['If it is not resolved, a complaint can be filed with the District Consumer Commission, including online through e-Daakhil.', 'தீர்வு கிடைக்கவில்லை என்றால், மாவட்ட நுகர்வோர் ஆணையத்தில், e-Daakhil வழியாக இணையத்திலும், புகார் பதிவு செய்யலாம்.']
    ],
    avoid: [
      ['Do not throw away the product, packaging or bill.', 'பொருள், பொட்டலம் அல்லது ரசீதை எறியாதீர்கள்.'],
      ['Do not rely only on phone calls; put the complaint in writing.', 'தொலைபேசி அழைப்புகளை மட்டும் நம்பாதீர்கள்; புகாரை எழுத்தில் கொடுங்கள்.']
    ],
    evidence: [
      ['Bill, invoice or order confirmation', 'ரசீது, விலைப்பட்டியல் அல்லது ஆர்டர் உறுதிப்படுத்தல்'],
      ['Warranty card or terms of service', 'உத்தரவாத அட்டை அல்லது சேவை விதிமுறைகள்'],
      ['Photos or videos of the defect', 'பழுதின் புகைப்படங்கள் அல்லது வீடியோக்கள்'],
      ['Complaint numbers, emails and replies from the business', 'புகார் எண்கள், மின்னஞ்சல்கள், நிறுவனத்தின் பதில்கள்']
    ],
    subject: ['Complaint about a defective product or deficient service', 'பழுதான பொருள் அல்லது குறைபாடுள்ள சேவை பற்றிய புகார்'],
    body: ['The product or service I paid for was defective or was not provided as promised. Please repair, replace or refund it.', 'நான் பணம் செலுத்திய பொருள் அல்லது சேவை பழுதாக இருந்தது அல்லது வாக்களித்தபடி வழங்கப்படவில்லை. அதைப் பழுதுநீக்கவும், மாற்றித் தரவும் அல்லது பணத்தைத் திருப்பித் தரவும்.']
  },
  {
    id: 'employment',
    topic: 'work',
    kind: 'civil',
    helplines: ['15100'],
    keywords: /salary|wages|unpaid|employer|terminat|fired from|dismiss|provident fund|gratuity|overtime|சம்பளம்|ஊதியம்|முதலாளி|வேலையிலிருந்து நீக்க|பணிநீக்கம்|பிஎஃப்|பணிக்கொடை/i,
    name: ['Unpaid salary or unfair treatment at work', 'சம்பளம் தரப்படவில்லை அல்லது பணியிடத்தில் நியாயமற்ற நடத்தை'],
    message: ['Unpaid wages, withheld dues and unfair termination are usually handled through a written demand and the Labour Department. Your appointment letter and pay records matter most.', 'தரப்படாத ஊதியம், நிறுத்தி வைக்கப்பட்ட நிலுவைகள், நியாயமற்ற பணிநீக்கம் ஆகியவை பொதுவாக எழுத்துப்பூர்வக் கோரிக்கை மற்றும் தொழிலாளர் துறை மூலம் கையாளப்படும். உங்கள் நியமனக் கடிதமும் ஊதியப் பதிவுகளும் மிக முக்கியம்.'],
    actions: [
      ['Send the employer a written demand listing the months and amounts due.', 'நிலுவையிலுள்ள மாதங்களையும் தொகைகளையும் பட்டியலிட்டு முதலாளிக்கு எழுத்துப்பூர்வக் கோரிக்கை அனுப்புங்கள்.'],
      ['If it is not paid, complain to the Labour Commissioner or Labour Officer for your area.', 'செலுத்தப்படவில்லை என்றால், உங்கள் பகுதிக்குரிய தொழிலாளர் ஆணையர் அல்லது தொழிலாளர் அலுவலரிடம் புகார் செய்யுங்கள்.'],
      ['For provident fund problems, use the EPFO grievance system.', 'வருங்கால வைப்பு நிதி (PF) பிரச்சினைகளுக்கு EPFO குறைதீர்ப்பு அமைப்பைப் பயன்படுத்துங்கள்.']
    ],
    avoid: [
      ['Do not sign a resignation or "full and final settlement" under pressure.', 'அழுத்தத்தின் கீழ் ராஜினாமா அல்லது "முழு மற்றும் இறுதித் தீர்வு" ஆவணத்தில் கையெழுத்திடாதீர்கள்.'],
      ['Do not take company property or data to force payment.', 'பணத்தைப் பெற வற்புறுத்த நிறுவனத்தின் பொருட்களையோ தரவையோ எடுத்துச் செல்லாதீர்கள்.']
    ],
    evidence: [
      ['Appointment letter, contract or ID card', 'நியமனக் கடிதம், ஒப்பந்தம் அல்லது அடையாள அட்டை'],
      ['Salary slips and bank statements showing earlier payments', 'சம்பளச் சீட்டுகளும் முந்தைய செலுத்துதல்களைக் காட்டும் வங்கி அறிக்கைகளும்'],
      ['Attendance records, emails or messages about work', 'வருகைப் பதிவுகள், பணி பற்றிய மின்னஞ்சல்கள் அல்லது செய்திகள்'],
      ['Termination or resignation letters', 'பணிநீக்கம் அல்லது ராஜினாமா கடிதங்கள்']
    ],
    subject: ['Demand for payment of salary and dues', 'சம்பளம் மற்றும் நிலுவைகளைச் செலுத்தக் கோரிக்கை'],
    body: ['My salary or other dues from my employment have not been paid. Please pay the outstanding amount.', 'என் பணிக்கான சம்பளம் அல்லது பிற நிலுவைகள் செலுத்தப்படவில்லை. நிலுவைத் தொகையைச் செலுத்துமாறு கேட்டுக்கொள்கிறேன்.']
  },
  {
    id: 'property',
    topic: 'property_family',
    kind: 'civil',
    helplines: ['15100'],
    keywords: /property|land|plot|encroach|boundary|patta|sale deed|evict|neighbou?r|trespass|சொத்து|நிலம்|மனை|ஆக்கிரமிப்பு|எல்லை|பட்டா|பத்திரம்|அண்டை வீட்டார்|வெளியேற்ற/i,
    name: ['Property, land or neighbour dispute', 'சொத்து, நிலம் அல்லது அண்டை வீட்டார் தகராறு'],
    message: ['Disputes over land, boundaries, title or possession are civil matters decided on documents. Forcible entry or damage can also be reported to the police.', 'நிலம், எல்லை, உரிமை அல்லது அனுபவம் பற்றிய தகராறுகள் ஆவணங்களின் அடிப்படையில் தீர்க்கப்படும் உரிமையியல் (சிவில்) விவகாரங்கள். வலுக்கட்டாய நுழைவு அல்லது சேதம் பற்றிக் காவல்துறையிடமும் புகார் செய்யலாம்.'],
    actions: [
      ['Collect your title papers: sale deed, patta, tax receipts and an encumbrance certificate.', 'உங்கள் உரிமை ஆவணங்களைச் சேகரியுங்கள்: கிரயப் பத்திரம், பட்டா, வரி ரசீதுகள், வில்லங்கச் சான்றிதழ்.'],
      ['Send a written notice asking the other side to stop or to vacate, and keep proof of sending.', 'நிறுத்துமாறு அல்லது காலி செய்யுமாறு எதிர்த்தரப்புக்கு எழுத்துப்பூர்வ அறிவிப்பு அனுப்பி, அனுப்பிய சான்றை வைத்திருங்கள்.'],
      ['For boundary or patta issues, apply to the Taluk office for a survey; for court action, see a lawyer.', 'எல்லை அல்லது பட்டா பிரச்சினைகளுக்கு வட்டாட்சியர் அலுவலகத்தில் நில அளவைக்கு விண்ணப்பியுங்கள்; நீதிமன்ற நடவடிக்கைக்கு வழக்கறிஞரைப் பாருங்கள்.']
    ],
    avoid: [
      ['Do not use force to take possession or to remove someone.', 'அனுபவத்தைப் பெறவோ ஒருவரை வெளியேற்றவோ வலுக்கட்டாயம் செய்யாதீர்கள்.'],
      ['Do not hand over original documents; give copies.', 'அசல் ஆவணங்களை ஒப்படைக்காதீர்கள்; நகல்களைக் கொடுங்கள்.']
    ],
    evidence: [
      ['Sale deed, patta or other title documents', 'கிரயப் பத்திரம், பட்டா அல்லது பிற உரிமை ஆவணங்கள்'],
      ['Tax receipts and electricity bills showing possession', 'அனுபவத்தைக் காட்டும் வரி ரசீதுகளும் மின் கட்டண ரசீதுகளும்'],
      ['Survey sketch and photos of the land or boundary', 'நில அளவை வரைபடமும் நிலம் அல்லது எல்லையின் புகைப்படங்களும்'],
      ['Earlier notices, complaints or court papers', 'முந்தைய அறிவிப்புகள், புகார்கள் அல்லது நீதிமன்ற ஆவணங்கள்']
    ],
    subject: ['Notice about a property dispute', 'சொத்துத் தகராறு பற்றிய அறிவிப்பு'],
    body: ['I have rights in the property described below and you are interfering with them. Please stop the interference.', 'கீழே விவரிக்கப்பட்ட சொத்தில் எனக்கு உரிமை உள்ளது; நீங்கள் அதில் தலையிடுகிறீர்கள். அந்தத் தலையீட்டை நிறுத்துமாறு கேட்டுக்கொள்கிறேன்.']
  },
  {
    id: 'family',
    topic: 'property_family',
    kind: 'civil',
    helplines: ['15100', '181'],
    keywords: /divorce|separat|maintenance|alimony|custody|inherit|succession|legal heir|partition|விவாகரத்து|பிரிந்து|ஜீவனாம்சம்|பராமரிப்பு|குழந்தை பொறுப்பு|வாரிசு|உயில்|பாகப்பிரிவினை/i,
    name: ['Family matter: divorce, maintenance, custody or inheritance', 'குடும்ப விவகாரம்: விவாகரத்து, பராமரிப்பு, குழந்தை பொறுப்பு அல்லது வாரிசுரிமை'],
    message: ['Divorce, maintenance, child custody and inheritance are decided by the Family Court or civil court, and the law that applies depends on your personal circumstances. Free legal aid is available to many people.', 'விவாகரத்து, பராமரிப்புத் தொகை, குழந்தை பொறுப்பு, வாரிசுரிமை ஆகியவை குடும்ப நீதிமன்றம் அல்லது உரிமையியல் நீதிமன்றத்தால் தீர்மானிக்கப்படும்; பொருந்தும் சட்டம் உங்கள் தனிப்பட்ட சூழ்நிலையைப் பொறுத்தது. பலருக்கு இலவச சட்ட உதவி கிடைக்கும்.'],
    actions: [
      ['Gather marriage, birth and income documents, and any earlier agreements.', 'திருமணம், பிறப்பு, வருமான ஆவணங்களையும் முந்தைய ஒப்பந்தங்களையும் சேகரியுங்கள்.'],
      ['Call 15100 or visit the District Legal Services Authority for free advice and mediation.', 'இலவச ஆலோசனைக்கும் சமரசத்திற்கும் 15100-ஐ அழையுங்கள் அல்லது மாவட்ட சட்டப் பணிகள் ஆணையத்திற்குச் செல்லுங்கள்.'],
      ['For inheritance, apply for a legal heir certificate at the Taluk office.', 'வாரிசுரிமைக்கு, வட்டாட்சியர் அலுவலகத்தில் வாரிசுச் சான்றிதழுக்கு விண்ணப்பியுங்கள்.']
    ],
    avoid: [
      ['Do not sign a settlement, release or blank paper without advice.', 'ஆலோசனை இல்லாமல் சமரசம், விடுதலைப் பத்திரம் அல்லது வெற்றுத் தாளில் கையெழுத்திடாதீர்கள்.'],
      ['Do not take a child away from the other parent without a court order.', 'நீதிமன்ற உத்தரவு இல்லாமல் குழந்தையை மற்ற பெற்றோரிடமிருந்து அழைத்துச் செல்லாதீர்கள்.']
    ],
    evidence: [
      ['Marriage certificate or wedding photos and invitation', 'திருமணச் சான்றிதழ் அல்லது திருமணப் புகைப்படங்களும் அழைப்பிதழும்'],
      ['Birth certificates of children', 'குழந்தைகளின் பிறப்புச் சான்றிதழ்கள்'],
      ['Income and expense proof for both sides, where known', 'இரு தரப்பினரின் வருமான, செலவுச் சான்றுகள் (தெரிந்தவரை)'],
      ['Death certificate, will or property papers for inheritance', 'வாரிசுரிமைக்கு: இறப்புச் சான்றிதழ், உயில் அல்லது சொத்து ஆவணங்கள்']
    ],
    subject: ['Request to resolve a family matter', 'குடும்ப விவகாரத்திற்குத் தீர்வு காணக் கோரிக்கை'],
    body: ['I am writing to ask that we resolve the family matter described below fairly and without delay.', 'கீழே விவரிக்கப்பட்ட குடும்ப விவகாரத்தை நியாயமாகவும் தாமதமின்றியும் தீர்க்க வேண்டும் என்று கேட்டுக்கொள்ள இதை எழுதுகிறேன்.']
  }
]
