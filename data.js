// Data for "2,000 Years of Catholic Commentary on Advent Readings"
// Editorial rule: type "quote" = short verbatim excerpt from a public-domain
// translation, verified at the linked source. type "summary" = our paraphrase
// of a real work verified to exist at the linked source. No invented quotes.
window.READINGS = [
  {
    id: "isaiah",
    ref: "Isaiah 40:1-5, 9-11",
    title: "Comfort, comfort my people",
    intro: "The opening of the Book of Consolation: God speaks tenderly to exiled Jerusalem, a voice prepares a highway in the wilderness, and the Lord comes both in might and as a shepherd carrying lambs."
  },
  {
    id: "psalm",
    ref: "Psalm 85:9-14",
    title: "Mercy and truth have met",
    intro: "The psalmist listens for God's word of peace: salvation is near, mercy and truth meet, righteousness and peace kiss, and truth springs from the earth. (Psalm 84 in Greek/Latin numbering.)"
  },
  {
    id: "peter",
    ref: "2 Peter 3:8-14",
    title: "New heavens and a new earth",
    intro: "God's patience is not slowness: a day is like a thousand years, the day of the Lord will come like a thief, and believers wait for new heavens and a new earth where righteousness dwells."
  },
  {
    id: "mark",
    ref: "Mark 1:1-8",
    title: "The voice in the wilderness",
    intro: "Mark opens with the prophets and John the Baptist: clothed in camel's hair, baptizing with water, pointing to the mightier one who will baptize with the Holy Spirit."
  }
];

window.ENTRIES = [
  // ---------- ISAIAH ----------
  {
    reading: "isaiah", author: "Jerome", era: "Fathers", century: "5th c.", year: 410,
    work: "Commentary on Isaiah (18 books)",
    type: "summary",
    text: "Jerome reads Isaiah first historically, then spiritually: the comfort announced to Jerusalem after exile is also a prophecy of Christ and the Church, so that Isaiah seems not merely to foretell the future but to narrate it. His prologue notes that earlier commentators such as Didymus began their exposition precisely at 'Comfort, comfort my people' (Isa 40:1), marking this chapter as the turning point of the book.",
    themes: ["comfort", "exile", "prophecy", "Christ"],
    sourceLabel: "Jerome, Commentary on Isaiah — HistoricalChristian.Faith",
    sourceUrl: "https://historicalchristian.faith/by_father.php?file=Jerome%2FCommentary%2520on%2520Isaiah.html"
  },
  {
    reading: "isaiah", author: "Thomas Aquinas", era: "Medieval", century: "13th c.", year: 1270,
    work: "Commentary on Isaiah (Expositio in Isaiam)",
    type: "summary",
    text: "Aquinas treats Isaiah's principal subject as the appearing of the Son of God, which is why, he notes, the book is read in the Church during Advent. The comfort of chapter 40 is therefore heard on two levels: God's consolation of Israel and the announcement of Christ's coming, read with Scripture interpreting Scripture.",
    themes: ["Advent", "incarnation", "consolation"],
    sourceLabel: "Aquinas, Commentary on Isaiah — HistoricalChristian.Faith",
    sourceUrl: "https://historicalchristian.faith/by_father.php?file=Thomas%2520Aquinas%2FCommentary%2520on%2520Isaiah.html"
  },
  {
    reading: "isaiah", author: "Bernard of Clairvaux", era: "Medieval", century: "12th c.", year: 1140,
    work: "Sermons for Advent (Sermones de tempore)",
    type: "summary",
    text: "Bernard's Advent sermons teach a threefold coming of Christ: in the flesh at Bethlehem, hiddenly in the soul of the believer, and in glory at the end, when 'all flesh will see the salvation of our God' (cf. Isa 40:5). Advent preparation means making room for the intermediate, hidden coming now.",
    themes: ["three comings", "preparation", "glory"],
    sourceLabel: "Bernard, Sermons on Advent and Christmas (1909 ed.) — Internet Archive",
    sourceUrl: "https://archive.org/download/sermonsofstberna0000jche/sermonsofstberna0000jche.pdf"
  },
  {
    reading: "isaiah", author: "Benedict XVI", era: "Modern", century: "21st c.", year: 2008,
    work: "Angelus, Second Sunday of Advent, 7 December 2008",
    type: "summary",
    text: "Benedict XVI hears Isaiah 40 as God's word to a people tried by exile: 'Comfort, comfort my people.' Today, he says, the Church stands as a sentinel for peoples worn out by poverty, refugees, and victims of violated rights, proclaiming 'Behold your God!' — a promise fulfilled in Christ, who inaugurated a radical exodus from the kingdom of evil to the Kingdom of God.",
    themes: ["comfort", "hope", "justice", "exodus"],
    sourceLabel: "Benedict XVI, Angelus 7 Dec 2008 — vatican.va",
    sourceUrl: "https://www.vatican.va/content/benedict-xvi/en/angelus/2008/documents/hf_ben-xvi_ang_20081207.html"
  },

  // ---------- PSALM 85 ----------
  {
    reading: "psalm", author: "Augustine of Hippo", era: "Fathers", century: "5th c.", year: 415,
    work: "Expositions on the Psalms (Enarrationes in Psalmos), on Psalm 85 [84]",
    type: "quote",
    text: "Do righteousness, and you shall have peace; that righteousness and peace may kiss each other.",
    note: "Augustine reads 'truth has sprung out of the earth' as Christ born of the Virgin, and also as the sinner's confession from which God's righteousness looks down in pardon.",
    themes: ["mercy", "truth", "righteousness", "peace", "confession"],
    sourceLabel: "Augustine, Exposition on Psalm 85 (NPNF trans., public domain)",
    sourceUrl: "https://saintapedia.org/wiki/Source:Augustine_of_Hippo,_Exposition_on_Psalm_85"
  },
  {
    reading: "psalm", author: "Bernard of Clairvaux", era: "Medieval", century: "12th c.", year: 1140,
    work: "Parable of the Four Daughters of God (on Psalm 85:10)",
    type: "summary",
    text: "From 'Mercy and truth have met together; righteousness and peace have kissed each other' Bernard developed his famous parable of the reconciliation of Mercy, Truth, Justice, and Peace in the work of redemption — an allegory that passed into medieval painting, poetry, and drama as the 'Four Daughters of God.'",
    themes: ["mercy", "truth", "justice", "peace", "redemption"],
    sourceLabel: "Keil & Delitzsch note on Bernard's parable, Psalm 85 commentary",
    sourceUrl: "https://Biblehub.com/commentaries/kad/psalms/85.htm"
  },
  {
    reading: "psalm", author: "John Paul II", era: "Modern", century: "21st c.", year: 2002,
    work: "General Audience catechesis on Psalm 84 [85], 25 September 2002",
    type: "summary",
    text: "John Paul II calls the psalm a joyful hymn of hope reflecting Israel's return from Babylonian exile. Its second half (vv. 10-14) describes a new world where God's love and faithfulness embrace and justice and peace kiss: mercy, truth, justice, and peace become the four cardinal points of a geography of the spirit, fulfilled when the eternal Son becomes man.",
    themes: ["hope", "return", "incarnation", "peace"],
    sourceLabel: "John Paul II, General Audience 25 Sep 2002 — vatican.va",
    sourceUrl: "http://www.vatican.va/holy_father/john_paul_ii/audiences/2002/documents/hf_jp-ii_aud_20020925_en.html"
  },

  // ---------- 2 PETER ----------
  {
    reading: "peter", author: "Augustine of Hippo", era: "Fathers", century: "5th c.", year: 426,
    work: "The City of God, Book XX (on the Last Judgment)",
    type: "summary",
    text: "Augustine devotes Book XX to the last judgment and treats Peter's prediction directly. Scripture, he notes, customarily uses 'day' for 'time,' so we need not know how many days the judgment occupies; and he reads 'one day is with the Lord as a thousand years' (2 Pet 3:8) against literal millennial calculations, insisting the Church professes that Christ will come to judge the living and the dead.",
    themes: ["judgment", "patience", "time", "hope"],
    sourceLabel: "Augustine, City of God Book XX (Dods trans., public domain)",
    sourceUrl: "https://saintapedia.org/wiki/Source:Augustine_of_Hippo,_The_City_of_God_(Book_XX)"
  },
  {
    reading: "peter", author: "Bede the Venerable", era: "Fathers", century: "8th c.", year: 730,
    work: "Commentary on the Catholic Epistles (on 2 Peter)",
    type: "summary",
    text: "Bede answers the mockers who call the Lord's coming delayed: believers should neither presume the day is near nor despair that it is far, but live so that, whenever he comes, he finds them prepared. On the new heavens and earth, Bede holds that the old world is changed for the better rather than replaced: the shape of this world passes away, not its substance, as the body rises spiritual.",
    themes: ["watchfulness", "renewal", "resurrection"],
    sourceLabel: "Bede, Commentary on 2 Peter — UECF",
    sourceUrl: "https://www.uecf.net/books/bede-on-the-catholic-epistles/chapter4.html"
  },
  {
    reading: "peter", author: "Thomas Aquinas", era: "Medieval", century: "13th c.", year: 1273,
    work: "Summa Theologiae, Supplement q. 74 (on the cleansing fire)",
    type: "summary",
    text: "Aquinas asks whether the fire of 2 Peter 3 will consume the elements. Following Bede's gloss, he answers that the final cleansing by fire corresponds to the first cleansing by water: the elements will not be consumed as to their substance, since their substance belongs to the perfection of the world; they will be changed and cleansed for the new heaven and new earth.",
    themes: ["fire", "renewal", "creation"],
    sourceLabel: "Aquinas, Summa Theologiae Supp. q.74 a.5 — CCEL",
    sourceUrl: "https://www.ccel.org/ccel/Aquinas/summa.XP_Q74_A5.html"
  },
  {
    reading: "peter", author: "Benedict XVI", era: "Modern", century: "21st c.", year: 2005,
    work: "Angelus, First Sunday of Advent, 27 November 2005",
    type: "summary",
    text: "Benedict XVI links Advent hope to 2 Peter 3:13 through Gaudium et Spes n. 39: God is preparing a new dwelling and a new earth in which righteousness dwells, and far from diminishing concern for this earth, the expectation of the new earth should spur us on, since here the body of a new human family grows.",
    themes: ["hope", "new earth", "work", "watchfulness"],
    sourceLabel: "Benedict XVI, Angelus 27 Nov 2005 — vatican.va",
    sourceUrl: "https://www.vatican.va/content/benedict-xvi/en/angelus/2005/documents/hf_ben-xvi_ang_20051127.html"
  },

  // ---------- MARK ----------
  {
    reading: "mark", author: "Gregory the Great", era: "Fathers", century: "6th c.", year: 593,
    work: "Homilies on the Gospels, Homily 7 (on John the Baptist)",
    type: "quote",
    text: "The way of the Lord to the heart is made straight, when His words of truth are received with humility.",
    note: "Gregory adds that John is rightly called a Voice because he precedes the Word, announcing the Redeemer's consolation to a lost people.",
    themes: ["humility", "voice", "preparation", "heart"],
    sourceLabel: "Gregory the Great, Homily 7 — Lectionary Central",
    sourceUrl: "https://www.lectionarycentral.com/advent4/GregoryGreat.html"
  },
  {
    reading: "mark", author: "Bede the Venerable", era: "Fathers", century: "8th c.", year: 730,
    work: "Commentary on Mark, as preserved in Aquinas's Catena Aurea",
    type: "quote",
    text: "Being about to write his Gospel, Mark rightly puts first the testimonies of the Prophets",
    note: "Bede explains that Mark opens with Malachi and Isaiah so that readers receive what follows without scruple of doubt, as things foretold by the Prophets; John is called both angel (messenger) and voice, because by his sound he preceded the Word.",
    themes: ["prophecy", "voice", "messenger"],
    sourceLabel: "Catena Aurea on Mark 1 (1842 trans., public domain)",
    sourceUrl: "https://www.ecatholic2000.com/catena/untitled-41.shtml"
  },
  {
    reading: "mark", author: "Thomas Aquinas", era: "Medieval", century: "13th c.", year: 1265,
    work: "Catena Aurea (Golden Chain) on Mark 1",
    type: "summary",
    text: "Aquinas compiles the Fathers verse by verse into a 'golden chain': Jerome on Mark the Levite evangelist, Bede comparing 'Son of God' with Matthew's 'Son of David,' and Hilary insisting Christ is Son of God by proper nature, not in name only. The chain itself became the medieval Church's way of hearing Mark 1 with the whole tradition at once.",
    themes: ["tradition", "Son of God", "compilation"],
    sourceLabel: "Catena Aurea, Mark 1 — Saintapedia (public-domain trans.)",
    sourceUrl: "https://saintapedia.org/wiki/Source:Catena_Aurea,_Mark_1"
  },
  {
    reading: "mark", author: "Benedict XVI", era: "Modern", century: "21st c.", year: 2011,
    work: "Angelus, Second Sunday of Advent, 4 December 2011",
    type: "summary",
    text: "Benedict XVI presents John the Baptist as an ascetic figure whose style calls Christians to moderation before Christmas, but whose mission goes deeper: an extraordinary appeal to conversion and inner change, beginning with recognition and confession of sin. Advent, he says, is time for honest self-assessment.",
    themes: ["conversion", "confession", "moderation"],
    sourceLabel: "Benedict XVI, Angelus 4 Dec 2011 — vatican.va",
    sourceUrl: "https://www.vatican.va/content/benedict-xvi/en/angelus/2011/documents/hf_ben-xvi_ang_20111204.html"
  },
  {
    reading: "mark", author: "Pope Francis", era: "Modern", century: "21st c.", year: 2020,
    work: "Angelus, Second Sunday of Advent, 6 December 2020",
    type: "summary",
    text: "Francis reads Mark 1:1-8 as an itinerary of conversion: first detachment from sin and worldliness, illustrated by John's austerity, then the search for God and his kingdom. Conversion, he stresses, is a grace to be asked for forcefully, not achieved by one's own strength.",
    themes: ["conversion", "grace", "detachment", "journey"],
    sourceLabel: "Francis, Angelus 6 Dec 2020 — vatican.va",
    sourceUrl: "http://www.vatican.va/content/francesco/en/angelus/2020/documents/papa-francesco_angelus_20201206.html"
  }
];
