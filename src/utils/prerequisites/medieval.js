// Prerequisites for medieval period works
export const workPrerequisites = {
// Virgil requires Homer
  'Virgil: Aeneid': [
    {
      work: 'Homer: Iliad',
      concepts: ['The epic hero', 'Heroic warfare', 'Kleos (glory)', 'The relationship between individual and community', 'Divine intervention'],
      why: 'Virgil\'s Aeneid is a Roman response to the Iliad, transforming Greek epic into Roman epic. Understanding the Iliad\'s account of heroic warfare, kleos, and the relationship between hero and community is essential for grasping how Virgil adapts these themes for Roman values and the founding of Rome.'
    },
    {
      work: 'Homeric Epics: Odyssey',
      concepts: ['The epic journey', 'Nostos (homecoming)', 'The relationship between past and present', 'The hero\'s return', 'Wandering and return'],
      why: 'The Aeneid combines the warfare of the Iliad with the journey of the Odyssey. Understanding the Odyssey\'s account of the epic journey, nostos, and the hero\'s wandering is essential for grasping how Virgil structures Aeneas\'s journey from Troy to Italy and the founding of Rome.'
    },
    {
      work: 'Greek Tragedy: Oresteia (Aeschylus)',
      concepts: ['Justice and revenge', 'The relationship between individual and state', 'The founding of institutions', 'The transformation of violence into law'],
      why: 'The Aeneid engages with tragic themes of justice and the founding of institutions. Understanding the Oresteia\'s account of the transformation of revenge into justice and the founding of legal institutions is essential for grasping how Virgil presents the founding of Rome as the establishment of order and justice.'
    }
  ],

  // Dante requires Virgil
  'Dante Alighieri: Divine Comedy': [
    {
      work: 'Virgil: Aeneid',
      concepts: ['The epic journey', 'The underworld', 'The relationship between past and present', 'The hero\'s descent', 'The founding of empire'],
      why: 'Dante\'s Divine Comedy uses Virgil as a guide and draws extensively on the Aeneid. Understanding the Aeneid\'s account of Aeneas\'s journey to the underworld and the founding of Rome is essential for grasping how Dante structures his journey through Hell, Purgatory, and Paradise and his vision of Christian empire.'
    },
    {
      work: 'Thomas Aquinas: Summa Theologiae',
      concepts: ['The relationship between reason and faith', 'The hierarchy of being', 'Virtue and sin', 'The relationship between individual and divine', 'Theology and philosophy'],
      why: 'Dante\'s Divine Comedy is structured by Thomistic theology and philosophy. Understanding Aquinas\'s synthesis of Aristotelian philosophy and Christian theology is essential for grasping how Dante structures the cosmos, the moral order, and the relationship between human and divine in the Comedy.'
    },
    {
      work: 'Aristotle: Nicomachean Ethics',
      concepts: ['Virtue', 'The hierarchy of goods', 'The relationship between individual and community', 'The good life'],
      why: 'Dante\'s moral structure in the Comedy draws on Aristotelian ethics. Understanding Aristotle\'s account of virtue, the hierarchy of goods, and the good life is essential for grasping how Dante structures the moral order of Hell, Purgatory, and Paradise.'
    },
    {
      work: 'Boethius: The Consolation of Philosophy',
      concepts: ['The relationship between philosophy and consolation', 'Fortune and providence', 'The relationship between human and divine', 'The ascent of the soul'],
      why: 'Dante was deeply influenced by Boethius\'s Consolation. Understanding Boethius\'s account of the relationship between philosophy and consolation, fortune and providence, is essential for grasping how Dante presents philosophy and theology as guides to understanding divine order.'
    }
  ],

  // Milton requires Virgil and Bible
  'John Milton: Paradise Lost': [
    {
      work: 'Virgil: Aeneid',
      concepts: ['The epic tradition', 'The epic hero', 'The relationship between individual and divine', 'The founding of empire', 'Blank verse'],
      why: 'Milton\'s Paradise Lost is a Christian epic modeled on the Aeneid. Understanding Virgil\'s epic structure, his account of the relationship between hero and divine, and his use of blank verse is essential for grasping how Milton adapts epic form for Christian themes and English verse.'
    },
    {
      work: 'Homer: Iliad',
      concepts: ['Epic warfare', 'The epic hero', 'Divine intervention', 'The relationship between human and divine'],
      why: 'Paradise Lost engages with the entire epic tradition, including the Iliad. Understanding the Iliad\'s account of epic warfare, the epic hero, and divine intervention is essential for grasping how Milton presents the war in heaven and the relationship between human and divine.'
    },
    {
      work: 'Homeric Epics: Odyssey',
      concepts: ['The epic journey', 'The relationship between past and present', 'Nostos', 'The hero\'s wandering'],
      why: 'Paradise Lost structures the fall and redemption as an epic journey. Understanding the Odyssey\'s account of the epic journey and nostos is essential for grasping how Milton presents the fall and the possibility of redemption as a journey.'
    },
    {
      work: 'Hebrew Bible/Tanakh: Book of Genesis',
      concepts: ['The creation', 'The fall', 'The relationship between human and divine', 'Sin and redemption', 'The covenant'],
      why: 'Paradise Lost retells the biblical story of creation and fall. Understanding Genesis\'s account of creation, the fall, and the relationship between human and divine is essential for grasping how Milton expands and interprets these themes in epic form.'
    },
    {
      work: 'Dante Alighieri: Divine Comedy',
      concepts: ['The epic journey', 'The relationship between human and divine', 'Sin and redemption', 'The structure of the cosmos'],
      why: 'Milton was influenced by Dante\'s Christian epic. Understanding the Divine Comedy\'s account of the relationship between human and divine, sin and redemption, and the structure of the cosmos is essential for grasping how Milton develops his own Christian epic vision.'
    }
  ],

  // Augustine
  'Augustine: City of God': [
    {
      work: 'Plato: Republic',
      concepts: ['The ideal state', 'Justice', 'The relationship between individual and community', 'The philosopher-king', 'The relationship between philosophy and politics'],
      why: 'Augustine\'s City of God responds to and transforms Platonic political philosophy. Understanding Plato\'s account of the ideal state, justice, and the relationship between philosophy and politics is essential for grasping how Augustine develops his account of the two cities (earthly and heavenly) and the relationship between Christian and political community.'
    },
    {
      work: 'Plotinus: Enneads',
      concepts: ['The One', 'Emanation', 'The ascent of the soul', 'The relationship between the intelligible and sensible', 'The relationship between the divine and the world'],
      why: 'Augustine was deeply influenced by Neoplatonism, especially Plotinus. Understanding Plotinus\'s account of the One, emanation, and the ascent of the soul is essential for grasping how Augustine develops his account of the relationship between God and the world and the ascent to God.'
    },
    {
      work: 'Hebrew Bible/Tanakh: Torah (Pentateuch)',
      concepts: ['Creation', 'The fall', 'The covenant', 'The relationship between God and humanity', 'Divine providence'],
      why: 'The City of God is a comprehensive interpretation of biblical history and theology. Understanding the Torah\'s account of creation, the fall, the covenant, and the relationship between God and humanity is essential for grasping how Augustine structures his account of the two cities and divine providence in history.'
    },
    {
      work: 'Cicero: On the Republic',
      concepts: ['The ideal state', 'Justice', 'The relationship between individual and community', 'Roman political thought'],
      why: 'Augustine\'s City of God responds to Roman political thought, especially Cicero. Understanding Cicero\'s account of the ideal state and justice is essential for grasping how Augustine critiques Roman political thought and develops his account of the heavenly city.'
    }
  ],
  'Augustine: Confessions': [
    {
      work: 'Plotinus: Enneads',
      concepts: ['The ascent of the soul', 'The relationship between the soul and the One', 'The conversion experience', 'The relationship between the intelligible and sensible'],
      why: 'Augustine\'s Confessions describes his conversion through Neoplatonism. Understanding Plotinus\'s account of the ascent of the soul and the relationship between soul and the One is essential for grasping how Augustine describes his own ascent and conversion to Christianity.'
    },
    {
      work: 'Plato: Phaedrus',
      concepts: ['The soul', 'The ascent of the soul', 'Love and beauty', 'The relationship between the soul and the divine'],
      why: 'The Confessions draws on Platonic accounts of the soul and its ascent. Understanding the Phaedrus\'s account of the soul, its ascent, and the relationship between love and beauty is essential for grasping how Augustine describes his own spiritual journey and conversion.'
    },
    {
      work: 'Cicero: Hortensius',
      concepts: ['The love of wisdom', 'Philosophy as a way of life', 'The conversion to philosophy'],
      why: 'Augustine\'s Confessions describes how reading Cicero\'s Hortensius converted him to the love of wisdom. Understanding how Cicero presents philosophy as a way of life is essential for grasping how Augustine describes his conversion to philosophy and then to Christianity.'
    }
  ],

  // Aquinas requires Aristotle and Augustine
  'Thomas Aquinas: Summa Theologiae': [
    {
      work: 'Aristotle: Nicomachean Ethics',
      concepts: ['Virtue', 'The good life', 'Practical wisdom', 'The relationship between individual and community', 'Happiness'],
      why: 'Aquinas\'s moral theology synthesizes Aristotelian ethics with Christian theology. Understanding Aristotle\'s account of virtue, the good life, and practical wisdom is essential for grasping how Aquinas develops his account of Christian virtue and the relationship between natural and supernatural goods.'
    },
    {
      work: 'Aristotle: Metaphysics',
      concepts: ['Substance', 'Actuality and potentiality', 'The unmoved mover', 'Being qua being', 'The relationship between form and matter'],
      why: 'Aquinas\'s metaphysics is fundamentally Aristotelian. Understanding Aristotle\'s account of substance, actuality and potentiality, and the unmoved mover is essential for grasping how Aquinas develops his account of God as pure act and the relationship between God and creation.'
    },
    {
      work: 'Augustine: Confessions',
      concepts: ['Grace', 'The relationship between faith and reason', 'The relationship between human and divine', 'The conversion experience'],
      why: 'Aquinas synthesizes Augustinian theology with Aristotelian philosophy. Understanding Augustine\'s account of grace, the relationship between faith and reason, and the relationship between human and divine is essential for grasping how Aquinas develops his synthesis.'
    },
    {
      work: 'Augustine: City of God',
      concepts: ['The two cities', 'Divine providence', 'The relationship between faith and reason', 'The relationship between theology and philosophy'],
      why: 'Aquinas\'s Summa engages with Augustinian theology throughout. Understanding Augustine\'s account of the two cities, divine providence, and the relationship between faith and reason is essential for grasping how Aquinas develops his systematic theology.'
    },
    {
      work: 'Pseudo-Dionysius: The Divine Names',
      concepts: ['Negative theology', 'The relationship between the divine and creation', 'The hierarchy of being', 'The ascent to God'],
      why: 'Aquinas was influenced by Pseudo-Dionysian negative theology. Understanding Pseudo-Dionysius\'s account of negative theology and the hierarchy of being is essential for grasping how Aquinas develops his account of how we can know God.'
    }
  ],

  // Shakespeare
  'William Shakespeare: Hamlet': [
    {
      work: 'Greek Tragedy: Oedipus Rex (Sophocles)',
      concepts: ['The tragic hero', 'Fate and free will', 'The relationship between knowledge and action', 'The Oedipus complex', 'The conflict between desire and law'],
      why: 'Hamlet engages with the tragic tradition, especially Oedipus Rex. Understanding Oedipus Rex\'s account of the tragic hero, fate and free will, and the relationship between knowledge and action is essential for grasping how Shakespeare develops these themes in Hamlet.'
    },
    {
      work: 'Seneca: Tragedies',
      concepts: ['Revenge tragedy', 'The relationship between reason and passion', 'Stoic philosophy', 'The tragic hero'],
      why: 'Hamlet is a revenge tragedy in the Senecan tradition. Understanding Seneca\'s revenge tragedies and his Stoic philosophy is essential for grasping how Shakespeare develops the themes of revenge, reason and passion, and the tragic hero in Hamlet.'
    },
    {
      work: 'Thomas Kyd: The Spanish Tragedy',
      concepts: ['Revenge tragedy', 'The ghost', 'The relationship between appearance and reality', 'The tragic hero'],
      why: 'Hamlet is directly influenced by Kyd\'s Spanish Tragedy. Understanding Kyd\'s revenge tragedy structure, the use of the ghost, and the relationship between appearance and reality is essential for grasping how Shakespeare develops these elements in Hamlet.'
    }
  ],,

  // Augustine
  'Augustine: City of God': [
    {
      work: 'Plato: Republic',
      concepts: ['The ideal state', 'Justice', 'The relationship between individual and community', 'The philosopher-king', 'The relationship between philosophy and politics'],
      why: 'Augustine\'s City of God responds to and transforms Platonic political philosophy. Understanding Plato\'s account of the ideal state, justice, and the relationship between philosophy and politics is essential for grasping how Augustine develops his account of the two cities (earthly and heavenly) and the relationship between Christian and political community.'
    },
    {
      work: 'Plotinus: Enneads',
      concepts: ['The One', 'Emanation', 'The ascent of the soul', 'The relationship between the intelligible and sensible', 'The relationship between the divine and the world'],
      why: 'Augustine was deeply influenced by Neoplatonism, especially Plotinus. Understanding Plotinus\'s account of the One, emanation, and the ascent of the soul is essential for grasping how Augustine develops his account of the relationship between God and the world and the ascent to God.'
    },
    {
      work: 'Hebrew Bible/Tanakh: Torah (Pentateuch)',
      concepts: ['Creation', 'The fall', 'The covenant', 'The relationship between God and humanity', 'Divine providence'],
      why: 'The City of God is a comprehensive interpretation of biblical history and theology. Understanding the Torah\'s account of creation, the fall, the covenant, and the relationship between God and humanity is essential for grasping how Augustine structures his account of the two cities and divine providence in history.'
    },
    {
      work: 'Cicero: On the Republic',
      concepts: ['The ideal state', 'Justice', 'The relationship between individual and community', 'Roman political thought'],
      why: 'Augustine\'s City of God responds to Roman political thought, especially Cicero. Understanding Cicero\'s account of the ideal state and justice is essential for grasping how Augustine critiques Roman political thought and develops his account of the heavenly city.'
    }
  ],
  'Augustine: Confessions': [
    {
      work: 'Plotinus: Enneads',
      concepts: ['The ascent of the soul', 'The relationship between the soul and the One', 'The conversion experience', 'The relationship between the intelligible and sensible'],
      why: 'Augustine\'s Confessions describes his conversion through Neoplatonism. Understanding Plotinus\'s account of the ascent of the soul and the relationship between soul and the One is essential for grasping how Augustine describes his own ascent and conversion to Christianity.'
    },
    {
      work: 'Plato: Phaedrus',
      concepts: ['The soul', 'The ascent of the soul', 'Love and beauty', 'The relationship between the soul and the divine'],
      why: 'The Confessions draws on Platonic accounts of the soul and its ascent. Understanding the Phaedrus\'s account of the soul, its ascent, and the relationship between love and beauty is essential for grasping how Augustine describes his own spiritual journey and conversion.'
    },
    {
      work: 'Cicero: Hortensius',
      concepts: ['The love of wisdom', 'Philosophy as a way of life', 'The conversion to philosophy'],
      why: 'Augustine\'s Confessions describes how reading Cicero\'s Hortensius converted him to the love of wisdom. Understanding how Cicero presents philosophy as a way of life is essential for grasping how Augustine describes his conversion to philosophy and then to Christianity.'
    }
  ],,

  // Aquinas requires Aristotle and Augustine
  'Thomas Aquinas: Summa Theologiae': [
    {
      work: 'Aristotle: Nicomachean Ethics',
      concepts: ['Virtue', 'The good life', 'Practical wisdom', 'The relationship between individual and community', 'Happiness'],
      why: 'Aquinas\'s moral theology synthesizes Aristotelian ethics with Christian theology. Understanding Aristotle\'s account of virtue, the good life, and practical wisdom is essential for grasping how Aquinas develops his account of Christian virtue and the relationship between natural and supernatural goods.'
    },
    {
      work: 'Aristotle: Metaphysics',
      concepts: ['Substance', 'Actuality and potentiality', 'The unmoved mover', 'Being qua being', 'The relationship between form and matter'],
      why: 'Aquinas\'s metaphysics is fundamentally Aristotelian. Understanding Aristotle\'s account of substance, actuality and potentiality, and the unmoved mover is essential for grasping how Aquinas develops his account of God as pure act and the relationship between God and creation.'
    },
    {
      work: 'Augustine: Confessions',
      concepts: ['Grace', 'The relationship between faith and reason', 'The relationship between human and divine', 'The conversion experience'],
      why: 'Aquinas synthesizes Augustinian theology with Aristotelian philosophy. Understanding Augustine\'s account of grace, the relationship between faith and reason, and the relationship between human and divine is essential for grasping how Aquinas develops his synthesis.'
    },
    {
      work: 'Augustine: City of God',
      concepts: ['The two cities', 'Divine providence', 'The relationship between faith and reason', 'The relationship between theology and philosophy'],
      why: 'Aquinas\'s Summa engages with Augustinian theology throughout. Understanding Augustine\'s account of the two cities, divine providence, and the relationship between faith and reason is essential for grasping how Aquinas develops his systematic theology.'
    },
    {
      work: 'Pseudo-Dionysius: The Divine Names',
      concepts: ['Negative theology', 'The relationship between the divine and creation', 'The hierarchy of being', 'The ascent to God'],
      why: 'Aquinas was influenced by Pseudo-Dionysian negative theology. Understanding Pseudo-Dionysius\'s account of negative theology and the hierarchy of being is essential for grasping how Aquinas develops his account of how we can know God.'
    }
  ],
};