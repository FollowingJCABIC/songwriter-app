export const LESSONS = [
  {
    id: "pitch-rhythm-basics",
    title: "Pitch vs. rhythm (the two dials)",
    level: "Beginner",
    minutes: 12,
    tags: ["foundations", "songwriting"],
    summary: "A song is mostly choices about notes (pitch) and time (rhythm). Learn the knobs you can turn.",
    sections: [
      {
        heading: "Two dials",
        body: [
          "Pitch is “which note?” Rhythm is “when and how long?” Harmony is multiple pitches stacked; groove is rhythm across parts.",
          "Songwriting gets easier when you name the dial you’re turning: are you changing chords (harmony), melody contour (pitch), or groove (rhythm)?",
        ],
        bullets: [
          "Pitch: melody notes, chord tones, key/scale, vocal range.",
          "Rhythm: meter, tempo, note lengths, syncopation, phrasing.",
          "Harmony: chord progression, tension/release, cadences.",
          "Form: sections (verse/chorus/bridge) and how they repeat.",
        ],
        callout: { tone: "good", title: "Rule of thumb:", body: "Change only one dial at a time when you’re stuck." },
      },
      {
        heading: "A practical workflow",
        body: [
          "Start with a tiny loop (2 or 4 bars). Lock it. Then write a contrasting section by changing one dial.",
          "When you have something, label it: key, tempo, form, and the chord loop. Labels help you rewrite on purpose.",
        ],
      },
    ],
    examples: [
      {
        title: "Same chords, different groove",
        description: "Use the same four-chord loop but shift melody rhythm to create a new hook.",
        key: "C",
        scale: "major",
        roman: ["I", "V", "vi", "IV"],
        bpm: 92,
      },
    ],
    practice: [
      "Write an 8-line lyric over any 4-chord loop. Make the first 4 lines mostly long notes (held vowels), and the next 4 lines mostly short notes (choppy rhythm). Same words, different rhythm.",
    ],
  },
  {
    id: "major-scale-degrees",
    title: "The major scale and scale degrees",
    level: "Beginner",
    minutes: 14,
    tags: ["scales", "melody"],
    summary: "Learn 1–7 (scale degrees) so you can talk about melody and chords in any key.",
    sections: [
      {
        heading: "Scale degrees = numbers",
        body: [
          "Instead of memorizing notes in every key, use numbers: 1 is the home note (tonic), 5 is the strong “pull” toward home, etc.",
          "Degrees let you reuse ideas. A melody like 1–2–3–5 works in C major (C–D–E–G) and also in A major (A–B–C#–E).",
        ],
        bullets: [
          "1 (tonic): home / rest.",
          "2: gentle motion (often a passing note).",
          "3: major/minor “color” note.",
          "4: wants to move (often to 3).",
          "5 (dominant): strong, stable, points back to 1.",
          "6: warm / wistful, common in pop hooks.",
          "7 (leading tone): tense, pulls to 1.",
        ],
      },
      {
        heading: "Songwriting use",
        body: [
          "Write a chorus melody mostly with 1, 3, 5, 6; add 2 and 4 as connectors; use 7 sparingly for tension.",
          "Try “target notes”: pick one note per line (like degree 3 or 6) and aim your melody toward it.",
        ],
        callout: { tone: "warn", title: "Common trap:", body: "Starting every phrase on 1 can sound predictable. Try starting on 3, 5, or 6." },
      },
    ],
    examples: [
      {
        title: "Degree-driven hook",
        description: "A hook that leans on 6 for that “lifting” feeling.",
        key: "G",
        scale: "major",
        roman: ["I", "V", "vi", "IV"],
        bpm: 100,
      },
    ],
    practice: ["In one key, write a 2-bar melody using only degrees 1, 2, 3, and 5. Then transpose it to a new key using the same degrees."],
  },
  {
    id: "triads-and-chord-qualities",
    title: "Triads: major, minor, diminished, augmented",
    level: "Beginner",
    minutes: 16,
    tags: ["chords", "harmony"],
    summary: "Triads are the basic chord blocks. Learn the four flavors and what they feel like.",
    sections: [
      {
        heading: "A triad = root + 3rd + 5th",
        body: [
          "Chord quality is mostly the 3rd: major has a major 3rd, minor has a minor 3rd. The 5th decides if it’s stable or unstable.",
        ],
        bullets: [
          "Major: bright / stable (e.g., C–E–G).",
          "Minor: darker / introspective (e.g., A–C–E).",
          "Diminished: tense / unstable (e.g., B–D–F).",
          "Augmented: dreamy / uncanny (e.g., C–E–G#).",
        ],
      },
      {
        heading: "Songwriting use",
        body: [
          "Most pop lives on major and minor triads. Diminished chords are great as passing tension (often on degree 7 in major).",
          "Augmented chords can be a quick color moment leading to a new chord a half-step away.",
        ],
        callout: { tone: "good", title: "Try this:", body: "Write a chorus using only two chords (I and vi). Focus on melody and rhythm to create contrast." },
      },
    ],
    examples: [
      {
        title: "Triads in motion",
        description: "A loop that highlights the contrast between major and minor.",
        key: "D",
        scale: "major",
        roman: ["I", "vi", "IV", "V"],
        bpm: 96,
      },
    ],
    practice: ["Pick a key. Write a 4-chord loop using two major triads and two minor triads. Then write a 4-line chorus melody using only chord tones (1,3,5 of each chord)."],
  },
  {
    id: "diatonic-chords-major",
    title: "Diatonic chords in a major key",
    level: "Beginner",
    minutes: 18,
    tags: ["chords", "roman numerals"],
    summary: "In major keys, chords have predictable qualities. Learn I–vii° and you can write thousands of songs.",
    sections: [
      {
        heading: "The seven diatonic triads (in major)",
        body: [
          "Build a triad on each scale degree. In major keys, the pattern of qualities is always the same:",
        ],
        bullets: ["I major", "ii minor", "iii minor", "IV major", "V major", "vi minor", "vii° diminished"],
      },
      {
        heading: "Functions: home, away, back",
        body: [
          "Think in three roles: tonic (home), predominant (sets up), dominant (pulls back).",
          "A simple song is often: tonic → predominant → dominant → tonic.",
        ],
        bullets: ["Tonic: I, vi (sometimes iii)", "Predominant: ii, IV", "Dominant: V, vii°"],
        callout: { tone: "warn", title: "Hook trick:", body: "Start your chorus on vi (relative minor) and resolve to I at the end." },
      },
    ],
    examples: [
      { title: "Classic pop cadence", description: "A very common resolution pattern.", key: "C", scale: "major", roman: ["vi", "IV", "V", "I"], bpm: 92 },
    ],
    practice: ["Write two 4-chord loops in the same key: one that ends on V (feels unfinished), and one that ends on I (feels finished). Use the same lyric and notice the change in “meaning”."],
  },
  {
    id: "rhythm-motifs-syncopation",
    title: "Rhythm motifs and syncopation",
    level: "Beginner",
    minutes: 16,
    tags: ["rhythm", "groove", "melody"],
    summary: "A hook is often a rhythm first. Learn to repeat a motif and then vary it.",
    sections: [
      {
        heading: "Motif: repeat a tiny thing",
        body: [
          "A motif can be as small as “short–short–long” or a specific offbeat accent. Repetition makes it memorable; variation keeps it alive.",
          "If your melody feels random, pick one rhythm for bar 1 and reuse it in bars 2–4 with small changes (one note different, one rest different).",
        ],
        bullets: [
          "Start with 1 bar. Loop it.",
          "Repeat it 3 times.",
          "Change it once (bigger note, rest, or syncopation).",
        ],
      },
      {
        heading: "Syncopation (tastefully)",
        body: [
          "Syncopation means emphasizing weak beats (like the “&” of 2). Use it to create lift in the chorus or to make a line feel urgent.",
          "Too much syncopation everywhere can blur the groove. Make one spot special: the hook entrance, or the last line of the chorus.",
        ],
        callout: { tone: "warn", title: "Easy win:", body: "Keep verse rhythm simple; let the chorus get more syncopated." },
      },
    ],
    examples: [
      { title: "Groove-first loop", description: "Use this loop and focus on rhythm, not note choices.", key: "A", scale: "major", roman: ["I", "V", "vi", "IV"], bpm: 104 },
    ],
    practice: [
      "Write a 4-bar chorus melody using ONE rhythm motif. Bars 1–3 repeat it; bar 4 changes it. Then write a second version where you add syncopation only on the last line.",
    ],
  },
  {
    id: "common-progressions",
    title: "Common chord loops (and how to use them)",
    level: "Beginner",
    minutes: 18,
    tags: ["chords", "progressions"],
    summary: "Learn a few loops, then learn to rotate them so verse and chorus can feel different without changing chords.",
    sections: [
      {
        heading: "Loops are frameworks, not clichés",
        body: [
          "A chord loop is like a camera angle: it shapes the emotional arc. The same loop can feel fresh with a new melody, rhythm, and lyric story.",
          "The secret is rotation. Starting the loop on a different chord can completely change the feeling.",
        ],
      },
      {
        heading: "Three loops to memorize",
        body: ["Try these in multiple keys. Don’t just play them—write over them."],
        bullets: ["I – V – vi – IV (stable, forward)", "vi – IV – I – V (lift + longing)", "I – vi – IV – V (classic, “storytelling”)"],
        callout: { tone: "good", title: "Rotate it:", body: "Keep the same 4 chords, but start on chord 2 or 3 for the chorus." },
      },
    ],
    examples: [
      { title: "Rotation demo", description: "Same chords; try starting on vi to brighten the hook.", key: "E", scale: "major", roman: ["I", "V", "vi", "IV"], bpm: 96 },
    ],
    practice: [
      "Pick ONE 4-chord loop. Write a verse starting on the first chord. Then write a chorus using the same chords but starting on a different chord (rotation). Keep the lyric topic the same; make the chorus feel like the “answer.”",
    ],
  },
  {
    id: "cadences-and-endings",
    title: "Cadences: how songs “end” (even mid-song)",
    level: "Beginner",
    minutes: 18,
    tags: ["cadence", "tension-release"],
    summary: "Cadences are musical punctuation. Use them to make lines feel finished or to create cliffhangers.",
    sections: [
      {
        heading: "Cadence = punctuation",
        body: [
          "A cadence is the last couple chords of a phrase. It tells the listener: period, comma, question mark, or “to be continued.”",
          "Song sections are made of phrases. If your verse feels like it never goes anywhere, you probably need clearer cadences.",
        ],
      },
      {
        heading: "Four useful cadences",
        body: ["You don’t need theory terms—just recognize the feelings."],
        bullets: [
          "Authentic: V → I (finished, grounded).",
          "Half: … → V (unfinished, wants more).",
          "Plagal: IV → I (“amen”, warm).",
          "Deceptive: V → vi (twist, keeps moving).",
        ],
        callout: { tone: "warn", title: "Chorus trick:", body: "End your chorus on V once (half cadence), then end on I the second time. It makes the repeat feel bigger." },
      },
    ],
    examples: [
      { title: "A clear resolution", description: "ii–V–I is a strong “landing”.", key: "C", scale: "major", roman: ["ii", "V", "I", "I"], bpm: 92 },
      { title: "Deceptive turn", description: "V to vi keeps the story going.", key: "C", scale: "major", roman: ["IV", "V", "vi", "vi"], bpm: 92 },
    ],
    practice: [
      "Write 4 short 2-bar endings in the same key: one ending on I (finished), one ending on V (cliffhanger), one ending on vi (twist), and one ending on IV then I (warm). Use the SAME melody rhythm for all four and feel how harmony changes meaning.",
    ],
  },
  {
    id: "melody-chord-tones",
    title: "Melody over chords: chord tones vs passing tones",
    level: "Beginner",
    minutes: 20,
    tags: ["melody", "chords"],
    summary: "If your melody clashes, land chord tones on strong beats and use non-chord tones as motion.",
    sections: [
      {
        heading: "Strong beats like chord tones",
        body: [
          "A simple guideline: on strong beats (often 1 and 3), use a note from the current chord. On weaker beats, you can pass through other scale notes.",
          "This doesn’t make you boring—it makes you clear. Once it’s clear, you can break the rule for impact.",
        ],
        bullets: ["Chord tones: the 1, 3, 5 of the chord (stable).", "Passing tones: in-between notes that connect chord tones (motion).", "Neighbor tones: step away and back (ornament)."],
      },
      {
        heading: "Write with target notes",
        body: [
          "Pick ONE target note per chord (often the 3rd). Aim phrases toward it. This makes melodies sound intentional.",
          "Try holding the 3rd of the I chord on the word that matters most in your chorus.",
        ],
        callout: { tone: "good", title: "Quick test:", body: "Sing only the notes on the strong beats. If that still sounds like a melody, you’re on track." },
      },
    ],
    examples: [
      { title: "Chord-tone chorus", description: "Try landing on the 3rd of each chord on beat 1.", key: "G", scale: "major", roman: ["I", "vi", "IV", "V"], bpm: 98 },
    ],
    practice: [
      "Over a 4-chord loop, write a 4-bar melody where beats 1 and 3 are chord tones, and beats 2 and 4 can be any scale note. Then write a second version where you intentionally clash ONCE (a spicy note) on the word you want to emphasize.",
    ],
  },
  {
    id: "song-form-basics",
    title: "Song form: verse, chorus, pre, bridge",
    level: "Beginner",
    minutes: 18,
    tags: ["form", "structure"],
    summary: "Form is how you manage repetition and contrast. Learn what each section is for.",
    sections: [
      {
        heading: "What sections do",
        body: [
          "Verse: details and story movement. Chorus: the big idea (emotion + title). Pre-chorus: rising tension. Bridge: a new angle.",
          "If your song feels like one long loop, you need contrast. Contrast can be chords, melody range, rhythm, lyrics, or arrangement.",
        ],
      },
      {
        heading: "Contrast checklist",
        body: ["Pick 2–3 contrast moves; don’t change everything at once."],
        bullets: ["Chords: new progression or new start chord (rotation).", "Melody: chorus higher range, longer notes, or repeated hook.", "Rhythm: denser rhythm in chorus, simpler in verse.", "Lyrics: verse = images, chorus = thesis (title)."],
        callout: { tone: "good", title: "Minimum viable song:", body: "Verse (8) → Chorus (8) → Verse (8) → Chorus (8). Keep it simple." },
      },
    ],
    examples: [
      { title: "Verse loop", description: "Steady, storytelling feel.", key: "C", scale: "major", roman: ["I", "vi", "IV", "V"], bpm: 92 },
      { title: "Chorus loop (rotation)", description: "Same chords, start on vi for lift.", key: "C", scale: "major", roman: ["vi", "IV", "I", "V"], bpm: 92 },
    ],
    practice: [
      "Outline a song with section lengths (bars). Then write ONLY the chorus lyric (4–8 lines) including the title. After that, write verse 1 that sets up the chorus.",
    ],
  },
  {
    id: "hook-writing",
    title: "Hooks: repetition with a twist",
    level: "Beginner",
    minutes: 18,
    tags: ["hooks", "chorus", "melody"],
    summary: "Hooks work because they repeat. They stay interesting because something shifts (rhythm, notes, words, or harmony).",
    sections: [
      {
        heading: "Three hook types",
        body: ["You can have more than one hook. Pick the main one and protect it."],
        bullets: ["Melodic hook: a memorable contour or leap.", "Rhythmic hook: a pattern people can clap.", "Lyrical hook: a title line with a strong image."],
      },
      {
        heading: "Repetition strategies",
        body: [
          "Repeat the hook exactly twice, then answer it with a variation.",
          "Or repeat the rhythm but change the notes (or repeat the notes but change the rhythm).",
        ],
        callout: { tone: "warn", title: "Common mistake:", body: "New melody every line in the chorus. Try fewer ideas, repeated more." },
      },
    ],
    examples: [
      { title: "Hook-friendly harmony", description: "A loop that leaves room for a repeated melodic cell.", key: "D", scale: "major", roman: ["I", "V", "vi", "IV"], bpm: 100 },
    ],
    practice: [
      "Write a 4-line chorus where lines 1–2 are the SAME melody rhythm, and line 3 is a variation. Make line 4 a clear cadence (end on I or V on purpose). Save two versions: one ending on I (final) and one ending on V (cliffhanger).",
    ],
  },
  {
    id: "lyrics-rhyme-imagery",
    title: "Lyrics: rhyme, imagery, and specificity",
    level: "Beginner",
    minutes: 20,
    tags: ["lyrics", "rhyme"],
    summary: "Great lyrics often use concrete images, clear verbs, and rhyme that supports the groove (not the other way around).",
    sections: [
      {
        heading: "Specific beats generic",
        body: [
          "Instead of “I’m feeling sad,” write what sadness looks like in a scene: objects, actions, and sensory details.",
          "Choose verbs that move: “I fold the map,” “I delete the photo,” “I miss the exit.”",
        ],
        callout: { tone: "good", title: "Exercise:", body: "Replace abstract words (love, pain, time) with concrete nouns and actions." },
      },
      {
        heading: "Rhyme tools (use, don’t obey)",
        body: ["Rhyme is a listener’s reward. Near rhymes can sound more conversational than perfect rhymes."],
        bullets: ["Perfect rhyme: night/light (strong, obvious).", "Near rhyme: night/time (softer).", "Assonance: same vowel sound (stay/wait).", "Consonance: same ending consonants (back/break).", "Internal rhyme: rhyme inside a line (subtle momentum)."],
      },
    ],
    practice: [
      "Write 8 lines about a specific moment (one place, one time). Use an AABB rhyme OR near rhymes. Then rewrite the same 8 lines as ABCB (only lines 2 and 4 rhyme). Notice how the “speed” changes.",
    ],
  },
  {
    id: "minor-key-foundations",
    title: "Minor keys: natural vs harmonic",
    level: "Intermediate",
    minutes: 18,
    tags: ["minor", "chords"],
    summary: "Minor songs often borrow from different minor scales to get a stronger V chord and a clearer pull home.",
    sections: [
      {
        heading: "Natural minor (Aeolian)",
        body: [
          "Natural minor is the major scale starting on degree 6. It has a softer dominant: v is minor, and 7 is not a leading tone.",
        ],
      },
      {
        heading: "Harmonic minor (raised 7)",
        body: [
          "Raise degree 7 to create a leading tone. This makes V major (or V7) and gives a strong pull to i.",
          "Songwriters mix these freely: you can be “in minor” but use the major V chord whenever you want that tension.",
        ],
        callout: { tone: "good", title: "Sound:", body: "If your chorus feels flat in minor, try making the V chord major." },
      },
    ],
    examples: [
      { title: "Minor with strong dominant", description: "i–VI–VII–V (borrow the V from harmonic minor).", key: "A", scale: "minor", roman: ["i", "VI", "VII", "V"], bpm: 90 },
    ],
    practice: ["Write an 8-bar verse in a minor key. In bars 7–8, use a major V chord to pull into the chorus on i."],
  },
  {
    id: "chord-color-sus-add",
    title: "Color chords: sus, add9, and 7ths (songwriter-friendly)",
    level: "Intermediate",
    minutes: 18,
    tags: ["chords", "color"],
    summary: "You can make a simple loop sound fresh by adding one note: 2, 4, 7, or 9.",
    sections: [
      {
        heading: "The point of color tones",
        body: [
          "Color tones add tension that resolves inside the chord. That’s why sus chords feel like they “want to move” even if the chord doesn’t change.",
          "Use color tones like seasoning: one or two per phrase is often enough.",
        ],
      },
      {
        heading: "Common options",
        body: ["These are easy on guitar/piano and very common in modern songwriting."],
        bullets: ["sus2 / sus4: replace the 3rd with 2 or 4 (tension, openness).", "add9: add the 9th without changing the basic triad (sparkle).", "7ths: add the 7th (more pull; can feel soulful or tense)."],
        callout: { tone: "good", title: "Easy move:", body: "Turn your V chord into a sus4 for one beat before resolving." },
      },
    ],
    examples: [
      { title: "Add color on purpose", description: "Play the loop, but make the V chord a sus4 briefly.", key: "C", scale: "major", roman: ["I", "V", "vi", "IV"], bpm: 96 },
    ],
    practice: [
      "Take a 4-chord loop you already wrote. Add ONE color move: (a) one sus chord, or (b) one add9 chord, or (c) one 7th chord. Keep everything else the same. Record both versions and compare.",
    ],
  },
  {
    id: "voice-leading-inversions",
    title: "Voice leading and inversions (smooth bass lines)",
    level: "Intermediate",
    minutes: 20,
    tags: ["harmony", "arrangement"],
    summary: "Inversions (slash chords) keep notes moving by small steps, making progressions feel connected and “professional.”",
    sections: [
      {
        heading: "Inversion = same chord, different bass",
        body: [
          "A slash chord (like G/B) means play a G chord with B in the bass. The harmony is similar, but the bass line changes the emotional contour.",
          "Songwriters use inversions to create stepwise bass motion, especially into the chorus.",
        ],
      },
      {
        heading: "A classic pop bass line",
        body: ["In C major, try: C → G/B → Am → F/A. The bass walks down: C–B–A–A (then often to G)."],
        bullets: ["Write the bass line first (by step).", "Then choose chords that contain those bass notes.", "Keep the melody simple so the bass movement is felt."],
        callout: { tone: "warn", title: "Don’t overdo it:", body: "Too many inversions can blur the harmony. Pick 1–2 moments per section." },
      },
    ],
    examples: [
      { title: "Smooth bass under a familiar loop", description: "Try adding inversions to connect chords by step.", key: "C", scale: "major", roman: ["I", "V", "vi", "IV"], bpm: 92 },
    ],
    practice: [
      "Write a 4-chord verse. Then rewrite it using at least one inversion so the bass moves mostly by step (no big jumps). Keep the chorus version simpler so it feels bigger and clearer.",
    ],
  },
  {
    id: "modal-interchange",
    title: "Modal interchange: borrowed chords that pop songs love",
    level: "Intermediate",
    minutes: 20,
    tags: ["borrowed chords", "color"],
    summary: "Borrow chords from the parallel minor to add drama: ♭VII, iv, ♭VI, ♭III.",
    sections: [
      {
        heading: "Borrowing from parallel minor",
        body: [
          "In C major, the parallel minor is C minor. You can borrow chords from C minor while staying “in C major” overall.",
          "Borrowed chords are like a quick shadow passing over a sunny scene—powerful when used sparingly.",
        ],
      },
      {
        heading: "Three high-impact borrowed chords",
        bullets: [
          "♭VII (in C: B♭ major): anthemic, rock/pop lift.",
          "iv (in C: F minor): cinematic, emotional pull.",
          "♭VI (in C: A♭ major): dramatic, nostalgic.",
        ],
        callout: { tone: "good", title: "Rule:", body: "Use one borrowed chord, then resolve back to diatonic chords so the listener keeps their footing." },
      },
    ],
    examples: [
      { title: "The ♭VII lift", description: "A classic borrowed chord move.", key: "C", scale: "major", roman: ["I", "bVII", "IV", "I"], bpm: 96 },
      { title: "The iv moment", description: "Briefly darken IV to iv for emotion.", key: "C", scale: "major", roman: ["I", "iv", "V", "I"], bpm: 92 },
    ],
    practice: [
      "Write a pre-chorus in a major key that uses ONE borrowed chord (♭VII or iv). Make the chorus return to a simple diatonic loop. Notice how the chorus feels “relieved” when the borrowed chord disappears.",
    ],
  },
  {
    id: "secondary-dominants",
    title: "Secondary dominants (V of something)",
    level: "Intermediate",
    minutes: 20,
    tags: ["tension", "dominant"],
    summary: "A quick way to add “forward motion”: temporarily treat another chord as home and aim a V chord at it.",
    sections: [
      {
        heading: "What it is",
        body: [
          "In a key, V normally resolves to I. A secondary dominant is a V chord that resolves to a chord other than I (like V/vi resolving to vi).",
          "This is like briefly shining a spotlight on your next chord so the change feels inevitable.",
        ],
      },
      {
        heading: "Songwriting use",
        body: [
          "Use one secondary dominant per section. Too many in a row can sound jazzy (cool if you want that).",
          "Great spots: right before the chorus, or as a “turnaround” at the end of a verse.",
        ],
      },
    ],
    examples: [
      { title: "Pull into vi", description: "V/vi → vi is a common pop lift into the relative minor.", key: "C", scale: "major", roman: ["I", "V/vi", "vi", "IV"], bpm: 96 },
    ],
    practice: ["In a major key, write a 4-chord loop that includes one secondary dominant resolving correctly (like V/ii→ii or V/vi→vi). Then write a 4-line chorus melody that lands on the target chord tone when it resolves."],
  },
  {
    id: "reharmonization",
    title: "Reharmonization: new chords under the same melody",
    level: "Intermediate",
    minutes: 20,
    tags: ["harmony", "melody"],
    summary: "Keep your melody and lyric, change the chords. It’s one of the fastest ways to level up a draft.",
    sections: [
      {
        heading: "Why reharmonize?",
        body: [
          "Melody is what people sing. Harmony is the emotional lighting. Changing chords can make the same lyric feel hopeful, bitter, calm, or urgent.",
          "Reharmonization is also a powerful editing tool: you can fix a boring section without rewriting the hook.",
        ],
      },
      {
        heading: "Three safe techniques",
        bullets: [
          "Swap relatives: I ↔ vi, IV ↔ ii (similar notes, new mood).",
          "Use a pedal tone: keep one note constant while chords shift under it.",
          "Delay resolution: replace V→I with V→vi (deceptive) once.",
        ],
        callout: { tone: "warn", title: "Constraint:", body: "Change only ONE chord at first. Big changes are easier after small wins." },
      },
    ],
    examples: [
      { title: "Relative swap idea", description: "Try replacing I with vi on the first pass, then back to I on the repeat.", key: "G", scale: "major", roman: ["I", "V", "vi", "IV"], bpm: 94 },
    ],
    practice: [
      "Take a chorus you wrote. Keep the melody exactly the same. Create two reharmonizations: (1) replace ONE chord with a relative (I↔vi or IV↔ii), and (2) use a deceptive move (V→vi) once. Record and label which emotion each version suggests.",
    ],
  },
  {
    id: "modulation-key-changes",
    title: "Key changes (modulation) without getting lost",
    level: "Intermediate",
    minutes: 18,
    tags: ["modulation", "form"],
    summary: "A key change is contrast. Use it for the last chorus or the bridge—then land it cleanly.",
    sections: [
      {
        heading: "Two songwriter-friendly ways",
        body: ["You don’t need complex theory to modulate. You need a clear before/after."],
        bullets: [
          "Last-chorus lift: move up 1–2 semitones for the final chorus (energy jump).",
          "Pivot chord: choose a chord that exists in both keys and reinterpret it (smooth).",
        ],
        callout: { tone: "good", title: "Tip:", body: "Make the melody do something new at the key change (higher note, longer hold). Harmony alone isn’t always enough." },
      },
      {
        heading: "How to keep it clear",
        body: ["When you change key, repeat the new tonic early. The listener needs orientation."],
      },
    ],
    practice: [
      "Write a chorus in one key. For the final repeat, modulate up by a whole step (e.g., C→D). Keep the chord shapes the same if you’re on guitar (capo helps). Make ONE lyric change in the last chorus to match the lift.",
    ],
  },
  {
    id: "bridge-writing",
    title: "Writing bridges: contrast that still belongs",
    level: "Intermediate",
    minutes: 20,
    tags: ["bridge", "form", "contrast"],
    summary: "A bridge is a new viewpoint. It often changes chords, melody range, and lyric angle—then sets up the final chorus.",
    sections: [
      {
        heading: "What a bridge is for",
        body: [
          "Verses progress the story; choruses repeat the thesis. A bridge adds perspective: a realization, a twist, a memory, a promise.",
          "Musically, bridges often move to a new chord area (like IV or vi) to refresh the ear before the last chorus.",
        ],
      },
      {
        heading: "Bridge contrast moves",
        bullets: [
          "New chord loop (often starting on IV or ii).",
          "Different rhythm density (half-time or double-time feel).",
          "Melody range shift (lower and intimate, or highest note in the song).",
          "Lyric angle: talk to “you”, then talk to “me”, or switch time (past/future).",
        ],
        callout: { tone: "warn", title: "Bridge length:", body: "Keep it short. 4 or 8 bars is enough if it does a clear job." },
      },
    ],
    examples: [
      { title: "Bridge that sets up return", description: "Start away from I, then move toward V to re-enter the chorus.", key: "E", scale: "major", roman: ["IV", "ii", "V", "V"], bpm: 96 },
    ],
    practice: [
      "Take a verse/chorus you wrote. Write a 4- or 8-bar bridge that starts on a non-I chord (try IV or ii), includes one lyric “turn” (new perspective), and ends on V to set up the final chorus.",
    ],
  },
];
