/* ============================================================
   📚 The Communication Mastery course (Free Upskill), in the CM course's format:
   the dashboard's Day cards → a day's Objectives page (what the trainee
   will be able to do, and the day's outline) → the day's steps, one at a
   time: the Training Agenda, then each module, then Day complete.
   This is the one place the course content is written down.

   A "day" of the engine is a Lesson here (unit): the decks are numbered 01–11, and a lesson in two parts has two decks.

   day        — the day's number. Progress is saved against it (the trainee
                record's dayProgress[<day>], which the Portal reads), so never
                renumber a day.
   title      — the day's title (the Day card's head, the day's pages).
   theme      — the short theme on the Day card's pill and the agenda.
   objectives — "By the end of today you'll be able to …".
   topics     — the day's outline, in deck order, with the slides each covers.
   modules    — the day's modules, in order. Each has a stable id (progress is
                saved against it too) and is one of:
                  kind "slides" — a lesson deck kept on this site: deck is its id in
                                 js/cs-decks.js (the slide images in decks/<deck>/,
                                 built by decks/build_decks.py).
                  kind "practice" — a practice session or simulation, played on the
                                 stage: sim is its id in js/cs-practice.js.
                  kind "deck"  — a Canva deck. link: the Canva view link
                                 (canva.com/design/<id>/<token>/view); the page
                                 embeds it as …/view?embed, so trainees see the
                                 slides, never the editor.
                  kind "video" — a recorded session on Google Drive. link: the
                                 file link (drive.google.com/file/d/<id>/view);
                                 the page embeds it as …/preview. The file must
                                 be shared with whoever takes the course (the
                                 legalsupporthelp.com Workspace, or anyone with
                                 the link), or the player asks them to sign in.
                  kind "game"  — an interactive activity on its own site. link: its
                                 address (https://<name>.lshtraining.workers.dev/),
                                 played inside the lesson. It keeps its own score;
                                 the course records only that it was gone through.
   A module is complete when the trainee moves on from it (Next), and the day
   when they finish its last step.

   An admin can replace a module's address without a deploy: Admin → Course
   links (stored in settings:course by module id; an empty box goes back to
   this file).
   ============================================================ */
window.LN_COURSE = {
  "title": "Communication Mastery Training",
  "track": "Communication Mastery Track",
  "headline": "Communication Mastery Professional Development Workshop",
  "role": "Legal Virtual Assistant",
  "days": [
    {
      "day": 1,
      "title": "Introduction to Accent Reduction",
      "theme": "Speech Clarity & Confidence",
      "icon": "🗣️",
      "objectives": [
        "Tell accent apart from pronunciation, and explain why the goal is reduction, not elimination",
        "Name the 4 areas of study: vowel sounds, consonant sounds, stress and tone",
        "Use the Relaxed Jaw technique and dynamic intonation on calls",
        "Explain what stress is: the length, volume and pitch of a vowel",
        "Read \"The Chaos\" aloud to practice irregular English spelling and sound"
      ],
      "topics": [
        {
          "h": "Can I Learn a New Accent? Accent vs. Pronunciation"
        },
        {
          "h": "Which Accent Is Correct? Why Reduction and Not Elimination"
        },
        {
          "h": "4 Areas of Study: Vowels, Consonants, Stress & Tone"
        },
        {
          "h": "What to Do with Your Mouth to Sound like a Native Speaker"
        },
        {
          "h": "Implications of Accents & What Stress Is"
        },
        {
          "h": "Reading Practice: The Chaos"
        }
      ],
      "modules": [
        {
          "id": "l1-deck",
          "kind": "deck",
          "title": "Introduction to Accent Reduction",
          "link": "https://www.canva.com/design/DAG6dqRVgrY/pyIjdagrEKn4f4avpGLCNA/view",
          "slides": 32
        },
        {
          "id": "l1-game",
          "kind": "game",
          "title": "Accent Myth Buster",
          "link": "https://introtoaccentreduction.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "Can I Learn a New Accent? Accent vs. Pronunciation",
        "Which Accent Is Correct? Why Reduction and Not Elimination",
        "4 Areas of Study: Vowels, Consonants, Stress & Tone",
        "What to Do with Your Mouth to Sound like a Native Speaker",
        "Implications of Accents & What Stress Is",
        "Reading Practice: The Chaos"
      ]
    },
    {
      "day": 2,
      "title": "Phonetics: Vowel Sounds",
      "theme": "Vowel Accuracy, Length & Reduction",
      "icon": "🅰️",
      "objectives": [
        "Tell lax (short) vowels, tense (long) vowels and diphthongs apart",
        "Explain how vowel errors affect client intake and case notes",
        "Recognize the vowel substitutions common among Filipino and LatAm speakers",
        "Say high-risk legal words with the right vowel",
        "Practice minimal pairs, the schwa and legal dialogues"
      ],
      "topics": [
        {
          "h": "Lax Vowels, Tense Vowels & Diphthongs"
        },
        {
          "h": "Why Focus on Vowel Sounds & the Root of the Problem"
        },
        {
          "h": "Filipino Vowel Challenges & Real Legal Word Risks"
        },
        {
          "h": "LatAm Vowel Challenges & Real Legal Word Risks"
        },
        {
          "h": "Shared Vowel Struggles"
        },
        {
          "h": "Vowel Exercises & Legal Dialogues"
        }
      ],
      "modules": [
        {
          "id": "l2-deck",
          "kind": "deck",
          "title": "Phonetics (Vowels)",
          "link": "https://www.canva.com/design/DAGVj57CF3k/gZ99nQ0fb_oPtgmPMDDD2g/view",
          "slides": 26
        },
        {
          "id": "l2-game",
          "kind": "game",
          "title": "Say It Clear! Pronunciation Challenge",
          "link": "https://phonetics.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "Lax Vowels, Tense Vowels & Diphthongs",
        "Why Focus on Vowel Sounds & the Root of the Problem",
        "Filipino Vowel Challenges & Real Legal Word Risks",
        "LatAm Vowel Challenges & Real Legal Word Risks",
        "Shared Vowel Struggles",
        "Vowel Exercises & Legal Dialogues"
      ]
    },
    {
      "day": 3,
      "title": "Parts of Speech",
      "theme": "Words That Work in Legal Drafting",
      "icon": "📝",
      "objectives": [
        "Identify the types of nouns and the functions a noun has in a sentence",
        "Use each type of pronoun correctly, including who / whom and which / that",
        "Tell regular, irregular, transitive, intransitive, modal, linking and helping verbs apart",
        "Choose and order adjectives, and place adverbs correctly",
        "Pick the right preposition for direction, time, place and spatial relationships",
        "Join ideas with coordinating, paired and subordinating conjunctions, and know the types of interjections"
      ],
      "topics": [
        {
          "h": "Part 1: Nouns & Noun Functions"
        },
        {
          "h": "Part 1: Pronouns"
        },
        {
          "h": "Part 1: Verbs"
        },
        {
          "h": "Part 2: Modal, Linking & Helping Verbs"
        },
        {
          "h": "Part 2: Adjectives & Adverbs"
        },
        {
          "h": "Part 2: Prepositions"
        },
        {
          "h": "Part 2: Conjunctions & Interjections"
        }
      ],
      "modules": [
        {
          "id": "l3-deck1",
          "kind": "deck",
          "title": "Parts of Speech · Part 1",
          "link": "https://www.canva.com/design/DAGt_QbFpEM/Tv8x59o237s2-Iv5xAAJ3w/view",
          "slides": 47,
          "label": "Slide Deck · Part 1"
        },
        {
          "id": "l3-deck2",
          "kind": "deck",
          "title": "Parts of Speech · Part 2",
          "link": "https://www.canva.com/design/DAHZND2QZPI/Yp56VX4djYbJKBCi0hF4KA/view",
          "slides": 44,
          "label": "Slide Deck · Part 2"
        },
        {
          "id": "l3-game",
          "kind": "game",
          "title": "Order in the Sort",
          "link": "https://partsofspeech.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "Nouns & Noun Functions",
        "Pronouns",
        "Verbs",
        "Modal, Linking & Helping Verbs",
        "Adjectives & Adverbs",
        "Prepositions"
      ]
    },
    {
      "day": 4,
      "title": "Phonetics: Consonant Sounds",
      "theme": "Crisp Articulation & Clusters",
      "icon": "🔤",
      "objectives": [
        "Tell voiced and voiceless consonants apart by feel",
        "Explain why consonant clarity matters on legal calls",
        "Say F / P, V / B, TH, S / Z, SH / CH, J and R sounds clearly in legal words",
        "Finish final consonants and consonant clusters without dropping or adding sounds",
        "Practice with minimal pairs, sentences and attorney dialogues"
      ],
      "topics": [
        {
          "h": "Consonants: Voiced & Voiceless"
        },
        {
          "h": "Why Consonant Clarity Matters & Shared Challenges"
        },
        {
          "h": "Filipino Difficulties: F / P, V / B, TH, S / Z & Final Clusters"
        },
        {
          "h": "LatAm Difficulties: V / B, SH / CH, J, R & Final Consonants"
        },
        {
          "h": "Consonant Exercises & Legal Dialogues"
        }
      ],
      "modules": [
        {
          "id": "l4-deck",
          "kind": "deck",
          "title": "Phonetics (Consonants)",
          "link": "https://www.canva.com/design/DAG67LVmTdA/ODJJ9-I86IIZZA7I8022qg/view",
          "slides": 30
        },
        {
          "id": "l4-game",
          "kind": "game",
          "title": "Say It Clear! Pronunciation Challenge",
          "link": "https://phonetics.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "Consonants: Voiced & Voiceless",
        "Why Consonant Clarity Matters & Shared Challenges",
        "Filipino Difficulties: F / P, V / B, TH, S / Z & Final Clusters",
        "LatAm Difficulties: V / B, SH / CH, J, R & Final Consonants",
        "Consonant Exercises & Legal Dialogues"
      ]
    },
    {
      "day": 5,
      "title": "Verb Tenses",
      "theme": "Past, Present, Future & Deadlines",
      "icon": "⏳",
      "objectives": [
        "Name the basic, perfect, progressive and perfect progressive tenses",
        "Use the present tenses for habits, facts, current actions and trends",
        "Use state verbs correctly, and know when they can be progressive",
        "Put past events in order with the past simple, progressive, perfect and perfect progressive",
        "Use the present perfect for experience and past events that matter now",
        "Talk about schedules, plans, promises and deadlines with the future forms"
      ],
      "topics": [
        {
          "h": "Part 1: What a Verb Tense Is"
        },
        {
          "h": "Part 1: Present Tenses & State Verbs"
        },
        {
          "h": "Part 1: Past Simple & Past Progressive"
        },
        {
          "h": "Part 2: Present Perfect"
        },
        {
          "h": "Part 2: Past Perfect, Past Perfect Progressive, Used To & Would"
        },
        {
          "h": "Part 2: Future Tenses"
        },
        {
          "h": "Part 2: Other Future Expressions"
        }
      ],
      "modules": [
        {
          "id": "l5-deck1",
          "kind": "deck",
          "title": "Verb Tenses · Part 1",
          "link": "https://www.canva.com/design/DAG679JyUf0/TD9KoACUnHC0Cmcsk8xMbQ/view",
          "slides": 44,
          "label": "Slide Deck · Part 1"
        },
        {
          "id": "l5-deck2",
          "kind": "deck",
          "title": "Verb Tenses · Part 2",
          "link": "https://www.canva.com/design/DAHZUrV-uf8/Qutx09uGqeCWPX53FhL84w/view",
          "slides": 57,
          "label": "Slide Deck · Part 2"
        },
        {
          "id": "l5-game",
          "kind": "game",
          "title": "Tense Files: Verb Tense Memory Match",
          "link": "https://verbtenses.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "What a Verb Tense Is",
        "Present Tenses & State Verbs",
        "Past Simple & Past Progressive",
        "Present Perfect",
        "Past Perfect, Past Perfect Progressive, Used To & Would",
        "Future Tenses"
      ]
    },
    {
      "day": 6,
      "title": "Pronunciation on Aspiration",
      "theme": "Voiceless Stops & Breath Control",
      "icon": "💨",
      "objectives": [
        "Explain what aspiration is",
        "Aspirate P, T and K where English calls for it",
        "Leave P, T and K unaspirated after S and before an unstressed vowel",
        "Tell liquids and glides apart, and handle a stop that comes before one",
        "Practice aspiration in legal words and sentences"
      ],
      "topics": [
        {
          "h": "What Aspiration Is"
        },
        {
          "h": "Aspirated Voiceless Stops: P, T & K"
        },
        {
          "h": "Unaspirated Stops after S"
        },
        {
          "h": "Unaspirated Stops before an Unstressed Vowel"
        },
        {
          "h": "Liquids & Glides"
        },
        {
          "h": "Legal Sentence Practice"
        }
      ],
      "modules": [
        {
          "id": "l6-deck",
          "kind": "deck",
          "title": "Pronunciation on Aspiration",
          "link": "https://www.canva.com/design/DAHJp7KWQ6I/AkcOI0GOHcrt4ZX_Ntu5nQ/view",
          "slides": 40
        }
      ],
      "takeaways": [
        "What Aspiration Is",
        "Aspirated Voiceless Stops: P, T & K",
        "Unaspirated Stops after S",
        "Unaspirated Stops before an Unstressed Vowel",
        "Liquids & Glides",
        "Legal Sentence Practice"
      ]
    },
    {
      "day": 7,
      "title": "Subject-Verb Agreement",
      "theme": "Precision in Legal Drafting",
      "icon": "⚖️",
      "objectives": [
        "Tell singular and plural nouns apart, including irregular and borrowed plurals",
        "Match the verb to its true subject when a phrase comes between them",
        "Apply agreement with or, either / or, neither / nor and and",
        "Choose the verb for portions, collective nouns, sums, distances and periods of time",
        "Use were for wishes and statements contrary to fact",
        "Handle \"the number\", titles, gerunds and inverted sentences"
      ],
      "topics": [
        {
          "h": "Singular & Plural Nouns"
        },
        {
          "h": "Plurals from Other Languages"
        },
        {
          "h": "Agreement: Phrases, Or / Nor & Compound Subjects"
        },
        {
          "h": "Portions, Here / There, Amounts & Collective Nouns"
        },
        {
          "h": "Wishes, Multiple Verbs & Uncountable Nouns"
        },
        {
          "h": "Relative Pronouns, Inversion, Titles & Linking Verbs"
        }
      ],
      "modules": [
        {
          "id": "l7-deck",
          "kind": "deck",
          "title": "Subject-Verb Agreement",
          "link": "https://www.canva.com/design/DAG7J8T2JNE/x3Qjoe2Z6V3PsMkqkOsZuw/view",
          "slides": 35
        },
        {
          "id": "l7-game",
          "kind": "game",
          "title": "Verb Verdict",
          "link": "https://svaactivity.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "Singular & Plural Nouns",
        "Plurals from Other Languages",
        "Agreement: Phrases, Or / Nor & Compound Subjects",
        "Portions, Here / There, Amounts & Collective Nouns",
        "Wishes, Multiple Verbs & Uncountable Nouns",
        "Relative Pronouns, Inversion, Titles & Linking Verbs"
      ]
    },
    {
      "day": 8,
      "title": "Intonation",
      "theme": "The Music of Legal English",
      "icon": "🎵",
      "objectives": [
        "Explain what rising and falling pitch tells the listener",
        "Connect words into sound groups instead of speaking word by word",
        "Use staircase intonation in statements, and move the stress when nouns become pronouns",
        "Tell statement and question intonation apart",
        "Stress new information, opinion, contrast and negatives",
        "Apply word stress rules for two-syllable words and suffixes, and to spelling and numbers"
      ],
      "topics": [
        {
          "h": "Part 1: Purpose & Function of Intonation"
        },
        {
          "h": "Part 1: Do's & Don'ts, Sound Groups"
        },
        {
          "h": "Part 1: Staircase Intonation"
        },
        {
          "h": "Part 1: Statements vs. Questions & Reasons for Intonation"
        },
        {
          "h": "Part 2: Word Stress Rules & Suffixes"
        },
        {
          "h": "Part 2: Spelling & Numbers"
        },
        {
          "h": "Part 2: Syllable Count Patterns & Building a Sentence"
        }
      ],
      "modules": [
        {
          "id": "l8-deck1",
          "kind": "deck",
          "title": "Intonation · Part 1",
          "link": "https://www.canva.com/design/DAG8PAOCG24/GRnwyTO524QuNms3S2DrfA/view",
          "slides": 38,
          "label": "Slide Deck · Part 1"
        },
        {
          "id": "l8-deck2",
          "kind": "deck",
          "title": "Intonation · Part 2",
          "link": "https://www.canva.com/design/DAHZ-p0s4m8/2Ob3ZfOrLByQb-KF02BiJw/view",
          "slides": 33,
          "label": "Slide Deck · Part 2"
        }
      ],
      "takeaways": [
        "Purpose & Function of Intonation",
        "Do's & Don'ts, Sound Groups",
        "Staircase Intonation",
        "Statements vs. Questions & Reasons for Intonation",
        "Word Stress Rules & Suffixes",
        "Spelling & Numbers"
      ]
    },
    {
      "day": 9,
      "title": "Reported Speech",
      "theme": "Accurate Reporting of What Was Said",
      "icon": "💬",
      "objectives": [
        "Tell direct speech and reported speech apart",
        "Use say and tell correctly",
        "Shift tenses back, and know when not to",
        "Change pronouns, time and place words when reporting",
        "Report questions, requests, commands and suggestions"
      ],
      "topics": [
        {
          "h": "Direct & Indirect Speech"
        },
        {
          "h": "Say & Tell, Reported Statements"
        },
        {
          "h": "Backshifting & Its Exceptions"
        },
        {
          "h": "Time, Place & Pronoun Changes"
        },
        {
          "h": "Reported Questions"
        },
        {
          "h": "Reported Commands, Requests & Suggestions"
        }
      ],
      "modules": [
        {
          "id": "l9-deck",
          "kind": "deck",
          "title": "Reported Speech",
          "link": "https://www.canva.com/design/DAG9RqZGCeA/tbzDXjJVUJdSIaA7OaxL2g/view",
          "slides": 29
        },
        {
          "id": "l9-game",
          "kind": "game",
          "title": "Wire Desk: Reported Speech Decoder",
          "link": "https://reportedspeech.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "Direct & Indirect Speech",
        "Say & Tell, Reported Statements",
        "Backshifting & Its Exceptions",
        "Time, Place & Pronoun Changes",
        "Reported Questions",
        "Reported Commands, Requests & Suggestions"
      ]
    },
    {
      "day": 10,
      "title": "Rhythm, Patterns & Informal Speech",
      "theme": "Linking, Stress & Everyday Speech",
      "icon": "🥁",
      "objectives": [
        "Link words smoothly: consonant to vowel, vowel to vowel, and same sounds",
        "Say \"the\" correctly before vowels and consonants",
        "Stress compound nouns, teens and tens, and noun / verb pairs",
        "Recognize the American T sounds: aspirated, flap, glottal stop, silent, unreleased and affricated",
        "Say can and can't so they can't be confused",
        "Pronounce final -s and -ed endings correctly"
      ],
      "topics": [
        {
          "h": "Part 1: Linking (Liaisons)"
        },
        {
          "h": "Part 1: The Word \"the\" & Same Sounds"
        },
        {
          "h": "Part 1: Syllable Stress, Teens & Tens, Omitted Syllables"
        },
        {
          "h": "Part 1: Informal Speech"
        },
        {
          "h": "Part 2: The American T"
        },
        {
          "h": "Part 2: The Letter X, Hidden Consonants, Can & Can't"
        },
        {
          "h": "Part 2: Silent H, \"and\", Final -S & -ED"
        }
      ],
      "modules": [
        {
          "id": "l10-deck1",
          "kind": "deck",
          "title": "Rhythm, Patterns & Informal Speech · Part 1",
          "link": "https://www.canva.com/design/DAG_5uLwRvM/71tvjAQEqQkUPa86thAPmw/view",
          "slides": 31,
          "label": "Slide Deck · Part 1"
        },
        {
          "id": "l10-deck2",
          "kind": "deck",
          "title": "Rhythm, Patterns & Informal Speech · Part 2",
          "link": "https://www.canva.com/design/DAHanlm4YgA/KTAJPpw6Q4q9c_GkcPaEnQ/view",
          "slides": 47,
          "label": "Slide Deck · Part 2"
        },
        {
          "id": "l10-game",
          "kind": "game",
          "title": "Speak the Rhythm",
          "link": "https://rhythmstresspatterns.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "Linking (Liaisons)",
        "The Word \"the\" & Same Sounds",
        "Syllable Stress, Teens & Tens, Omitted Syllables",
        "Informal Speech",
        "The American T",
        "The Letter X, Hidden Consonants, Can & Can't"
      ]
    },
    {
      "day": 11,
      "title": "Conditionals",
      "theme": "Cause & Effect in Legal English",
      "icon": "🔀",
      "objectives": [
        "Form the zero, first, second and third conditionals",
        "Choose the conditional that fits a fact, a likely result, an unlikely one or a past that can't change",
        "Use when, unless and provided / providing that in place of if",
        "Correct common conditional mistakes",
        "Complete legal scenarios with the right conditional"
      ],
      "topics": [
        {
          "h": "Zero, First, Second & Third Conditionals"
        },
        {
          "h": "Alternatives to \"If\""
        },
        {
          "h": "If-Clause & Main Clause"
        },
        {
          "h": "Activities & Answers"
        }
      ],
      "modules": [
        {
          "id": "l11-deck",
          "kind": "deck",
          "title": "Conditionals",
          "link": "https://www.canva.com/design/DAHJp2OAme8/yi-7Rued0gOK65ip02nj0A/view",
          "slides": 17
        },
        {
          "id": "l11-game",
          "kind": "game",
          "title": "Cut the Fluff: Speaking Arcade",
          "link": "https://thoughtorganization.lshtraining.workers.dev/"
        }
      ],
      "takeaways": [
        "Zero, First, Second & Third Conditionals",
        "Alternatives to \"If\"",
        "If-Clause & Main Clause",
        "Activities & Answers"
      ]
    }
  ]
};

/* The embeddable address for a share link. Returns "" for anything that isn't
   a Canva design or a Drive file, so a typo never puts a stranger's page in the frame. */
window.lnEmbed = {
  deck: function(link){
    var m = /^https:\/\/(?:www\.)?canva\.com\/design\/([A-Za-z0-9_-]+)\/([A-Za-z0-9_-]+)/.exec(String(link || "").trim());
    return m ? "https://www.canva.com/design/" + m[1] + "/" + m[2] + "/view?embed" : "";
  },
  video: function(link){
    var s = String(link || "").trim();
    var m = /^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/.exec(s) || /^https:\/\/drive\.google\.com\/open\?id=([A-Za-z0-9_-]+)/.exec(s);
    return m ? "https://drive.google.com/file/d/" + m[1] + "/preview" : "";
  },
  // An activity's address, only on LSH's own lshtraining.workers.dev.
  game: function(link){
    var m = /^https:\/\/([a-z0-9-]+)\.lshtraining\.workers\.dev\/?$/.exec(String(link || "").trim());
    return m ? "https://" + m[1] + ".lshtraining.workers.dev/" : "";
  },
  // The embed address for a module of either kind, and the page "Open in a new tab" goes to (the viewer, never the Canva editor).
  embed: function(kind, link){ return kind === "video" ? this.video(link) : this.deck(link); },
  page: function(kind, link){ var e = this.embed(kind, link); return kind === "video" ? e.replace(/\/preview$/, "/view") : e.replace(/\?embed$/, ""); }
};
