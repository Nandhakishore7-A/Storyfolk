import {collection} from './collection.mjs?v=6';
import {founders} from './founders.mjs';
const commons = [
  {
    "id": "trust",
    "speaker": "Jimmy Wales",
    "event": "Wikimania · 2025",
    "duration": 233,
    "title": "How to earn trust in a big idea",
    "skill": "Trust",
    "technique": "Credibility",
    "keywords": "Wikipedia cofounder founder startup pitch product trust community proof team credibility investor fundraising",
    "intro": "Use a product people know to explain a principle they can’t see.",
    "beats": [
      [
        0,
        "Start with a puzzle",
        "Wikipedia lets strangers edit the same page. Why would a reader trust it? That tension gives a familiar product a fresh question.",
        "Open with the part of your idea a customer would doubt."
      ],
      [
        64,
        "Make trust visible",
        "Listen for a lesson that can be tested against Wikipedia. An edit history, for example, lets a reader check a change. A mechanism is easier to believe than a promise.",
        "Show one thing a sceptical customer can check for themselves."
      ],
      [
        165,
        "Leave a rule behind",
        "Wales turns experience with one project into lessons about trust. A useful test is whether you could apply a lesson outside that project.",
        "Say your rule in one breath. Then name a choice it changed."
      ]
    ],
    "example": "Would you let a stranger change your design? We let clients suggest edits, but the weaver approves every change. Can we try that on one pattern?",
    "prompt": "Name a doubt, show the safeguard and ask a customer to try it.",
    "author": "Jimmy Wales",
    "rights": "by-sa",
    "youtube": null,
    "file": "Jimmy_Wales_on_Trust,_Wikipedia,_and_the_lessons_he's_learned_-_Lightning_Talk_-_Wikimania_Day_3_-_Nairobi.webm",
    "hash": "5/5d",
    "art": 0,
    "reviewed": "2026-12-14"
  },
  {
    "id": "urgency",
    "speaker": "Greta Thunberg",
    "event": "Katowice · 2018",
    "duration": 219,
    "title": "Make the cost of waiting feel real",
    "skill": "Hooks",
    "technique": "Contrast",
    "keywords": "opening hook pitch tension action why now urgency climate emotion deadline investors problem",
    "intro": "Show how long a problem has lasted, then give the listener a choice.",
    "beats": [
      [
        0,
        "Open with elapsed time",
        "Twenty-five years of appeals give the listener a measure of delay. Time makes an abstract problem easier to picture.",
        "Start with a true time span. What has your customer been waiting for?"
      ],
      [
        62,
        "Change the roles",
        "Children taking responsibility while adults hesitate reverses expectations. The contrast gives the speech its emotional force.",
        "Pair what people expect with what actually happens."
      ],
      [
        154,
        "Give the audience a choice",
        "The argument shifts from asking leaders to act to people acting themselves. Listen for the change in who has agency.",
        "Finish with an action your listener can take today."
      ]
    ],
    "example": "For three semesters we’ve asked students to find mentors. What if mentors came to the students? Could you host one 20-minute session this Friday?",
    "prompt": "Explain why this week matters. End with one small, time-bound ask.",
    "author": "We Don’t Have Time · Footage by UNFCCC, Justin K. Davey",
    "rights": "by",
    "youtube": "1Cve4bLDrlM",
    "file": "Greta_Thunberg_speech_to_UN_secretary_general_Ant%C3%B3nio_Guterres.webm",
    "hash": "5/5f",
    "art": 1,
    "reviewed": "2026-12-14"
  },
  {
    "id": "connection",
    "speaker": "Barack Obama",
    "event": "Global Entrepreneurship Summit · 2015",
    "duration": 1703,
    "title": "Win the room before you pitch",
    "skill": "Connection",
    "technique": "Repetition",
    "keywords": "rapport Kenya Nairobi local examples founder origin audience customer personal hooks connection persuasion entrepreneurship M-Pesa sales",
    "intro": "Find common ground, then use examples that belong to your audience.",
    "beats": [
      [
        0,
        "Make the greeting personal",
        "Obama greets the Nairobi audience in familiar words and connects his family to Kenya. He gives a reason this occasion matters to him.",
        "Name a real link to the people in the room. Skip the generic compliment."
      ],
      [
        135,
        "Acknowledge the obstacles",
        "The speech moves from the promise of entrepreneurship to the difficulty of finding capital, training and mentors. The repeated phrasing lets listeners anticipate the rhythm.",
        "Repeat a short phrase twice, each time with a different obstacle."
      ],
      [
        315,
        "Bring the proof home",
        "M-Pesa and Ushahidi connect a global argument to Kenyan inventions. Recognisable examples make the audience part of the achievement.",
        "Use a local example the room knows. Credit the people who made it work."
      ]
    ],
    "example": "Last semester I stood in this very queue. We waited for a token. We waited again for a receipt. Our canteen team tried one digital slip for both.",
    "prompt": "Start with something you share with the audience. Prove your claim with one local example.",
    "author": "The White House",
    "rights": "us",
    "youtube": "MZxZ2FGmOrg",
    "file": "The_President_Speaks_at_the_Global_Entrepreneurship_Summit.webm",
    "hash": "f/f7",
    "art": 2,
    "reviewed": "2026-12-14"
  },
  {
    "id": "answers",
    "speaker": "Linus Torvalds",
    "event": "Open Source Summit Japan · 2023",
    "duration": 1848,
    "title": "Answer a tough question plainly",
    "skill": "Clarity",
    "technique": "Analogy",
    "keywords": "Linux Git AI code technical product pitch explaining technology q&a objections interview investor developer clarity jargon",
    "intro": "Take a broad technical question down to the scale of someone’s daily work.",
    "beats": [
      [
        0,
        "Listen for the real question",
        "In this conversation with Dirk Hohndel, each topic starts with a question. Listen for the concern underneath the technical words.",
        "Repeat an investor’s question in everyday language before you answer it."
      ],
      [
        540,
        "Separate the people from the system",
        "Consider the discussion of maintainers. Even a technical project depends on people doing demanding work over time. Putting a person in the explanation makes the constraint concrete.",
        "Who actually has to live with the problem after the demo ends?"
      ],
      [
        1010,
        "Use a familiar comparison",
        "Torvalds discusses AI catching everyday coding mistakes through the lens of autocorrect. The comparison makes a modest use of a big technology easy to imagine.",
        "Compare one feature to an everyday tool, then explain where the comparison stops."
      ]
    ],
    "example": "Does it replace a designer? No. Think of it as spellcheck for fabric patterns. It flags a missing repeat, and the designer decides what to fix.",
    "prompt": "Answer a hard question in one sentence. Add a comparison and name a limit.",
    "author": "The Linux Foundation",
    "rights": "by",
    "youtube": "OvuEYtkOH88",
    "file": "Keynote-_Linus_Torvalds,_Creator_of_Linux_&_Git,_in_Conversation_with_Dirk_Hohndel.webm",
    "hash": "0/00",
    "art": 3,
    "reviewed": "2026-12-14"
  },
  {
    "id": "origin",
    "speaker": "Michelle Obama",
    "event": "Let Girls Learn · 2015",
    "duration": 1028,
    "title": "Tell your origin story in one scene",
    "skill": "Emotion",
    "technique": "Detail",
    "keywords": "childhood founder story origin storytelling empathy emotion personal education London background team recruitment connection vulnerability",
    "intro": "Make one small detail carry the weight of a much bigger idea.",
    "beats": [
      [
        0,
        "Begin with the people present",
        "Michelle Obama recognises the students and staff at the school before talking about her life. The personal story has a clear audience.",
        "Who needs to hear this story, and what do you already know about them?"
      ],
      [
        100,
        "Choose an object",
        "A wooden partition splits the bedroom she shared with her brother. You can picture a whole childhood through a single detail.",
        "Replace an adjective like difficult with something you could photograph."
      ],
      [
        215,
        "Hand the story back",
        "She connects the advice she heard at home to the advice the girls might hear from their own parents. The audience gets a place inside the story.",
        "Bridge from your experience to a situation your listener recognises."
      ]
    ],
    "example": "My mother kept every fabric sample in a biscuit tin. When a buyer asked for last year’s blue, she emptied it onto the floor. What do you reach for when that call comes?",
    "prompt": "Choose one object from the day you noticed the problem. Connect it to your listener.",
    "author": "The White House",
    "rights": "us",
    "youtube": "d0sao_1gILs",
    "file": "The_First_Lady_Speaks_in_London_on_the_Let_Girls_Learn_Initiative.webm",
    "hash": "2/2f",
    "art": 4,
    "reviewed": "2026-12-14"
  },
  {
    "id": "access",
    "speaker": "Michael Eisen",
    "event": "Open Access Week · 2014",
    "duration": 1010,
    "title": "Explain the problem behind your mission",
    "skill": "Persuasion",
    "technique": "Reframing",
    "keywords": "open access research PLOS cofounder founder mission value proposition business persuasion funding evidence customer problem solution investor pitch clarity",
    "intro": "Explain a system through the person who gets stuck inside it.",
    "beats": [
      [
        0,
        "Define the stakes",
        "Eisen’s subject is open access to research. A useful way into the issue is to picture one person trying to read a paper. What stops them?",
        "Write a sentence beginning with the person who feels the problem."
      ],
      [
        275,
        "Look for a contradiction",
        "Consider the gap between publishing knowledge and putting it beyond some readers’ reach. A gap between intent and outcome is a reason to keep listening.",
        "Describe what a system promises and what one user actually gets."
      ],
      [
        660,
        "Describe the change",
        "Eisen co-founded PLOS. Use his discussion of access to ask what would be different for the reader if the model changed.",
        "Describe the new experience in verbs. What can someone do now?"
      ]
    ],
    "example": "Our college buys research access, but a student off campus can still hit a paywall. We show the legal open copy beside the paper. Could we test it with your reading list?",
    "prompt": "Show a contradiction and the change a customer can see. Ask for a small pilot.",
    "author": "Authors Alliance",
    "rights": "by",
    "youtube": "wYIRDcjPjD8",
    "file": "Interview_with_Michael_Eisen_on_Open_Access.webm",
    "hash": "a/ab",
    "art": 5,
    "reviewed": "2026-12-14"
  }
];

// Keep the original deep links and lead with a mix of speakers and publishers.
export const talks = [...founders.slice(0,6),...collection.slice(0,6),...founders.slice(6,12),
  ...collection.slice(6,12),...commons.slice(0,3),...founders.slice(12),...collection.slice(12,25),
  ...commons.slice(3),...collection.slice(25)];
export const speakers = ['Steve Jobs','Jensen Huang','Mark Zuckerberg','Elon Musk'];
const featured = founders.filter(t=>speakers.includes(t.speaker));
export const reels = [0,1,2].flatMap(i=>featured.map(t=>{
  const [start,title,insight,exercise]=t.beats[i];
  return {id:t.id+'-'+i, talk:t, i, start, end:start+Math.min(55,t.lengths[i]), title, insight, exercise};
}));
export function playerURL(t,start=0,end=null,play=false){
  if(t.rights!=='embed'||!/^[\w-]{11}$/.test(t.youtube))throw Error('Unknown video');
  const url=new URL('https://www.youtube-nocookie.com/embed/'+t.youtube);
  url.searchParams.set('playsinline','1');
  if(start)url.searchParams.set('start',start);
  if(end)url.searchParams.set('end',end);
  if(play)url.searchParams.set('autoplay','1');
  return url.href;
}
export const licenses = {
  embed:['YouTube player terms','https://www.youtube.com/static?template=terms'],
  'by-sa':['CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/'],
  by:['CC BY 3.0','https://creativecommons.org/licenses/by/3.0/'],
  us:['Public domain in the US','https://obamawhitehouse.archives.gov/copyright']
};
export function media(t) {
  if(t.rights==='embed')return {source:'https://www.youtube.com/watch?v='+t.youtube};
  const base='https://upload.wikimedia.org/wikipedia/commons/';
  const path=t.hash+'/'+t.file;
  return {
    original:base+path,
    smaller:base+'transcoded/'+path+'/'+t.file+'.480p.vp9.webm',
    source:'https://commons.wikimedia.org/wiki/File:'+t.file
  };
}
export function search(query,skill,items=talks){
  const tokens=query.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
  const words=tokens.filter(w=>!['a','an','how','to','the','i','do','my','can','for','about','in','of'].includes(w));
  return items.filter(t=>{
    const fields=[t.speaker,t.author,t.event,t.sourceTitle,t.title,t.skill,t.technique,t.keywords,t.intro,t.prompt,t.beats.flat().join(' ')].join(' ').toLowerCase();
    return (!skill || t.skill===skill || t.keywords.split(' ').includes(skill.toLowerCase())) &&
      (words.length?words:tokens).every(word=>word.length<=2 ? fields.split(/[^\p{L}\p{N}]+/u).includes(word) : fields.includes(word));
  });
}
export const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
export function estimate(text){
  const words=text.trim().split(/\s+/).filter(Boolean).length;
  const seconds=Math.ceil(words*60/130);
  return {words,seconds};
}

