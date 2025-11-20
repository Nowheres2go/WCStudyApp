// Prerequisites for ancient period works
export const workPrerequisites = {
  // Aristotle requires Plato
  'Aristotle: Nicomachean Ethics': [
    {
      work: 'Plato: Republic',
      concepts: ['Theory of Forms', 'Justice as harmony', 'Virtue and knowledge', 'The good life'],
      why: 'Aristotle\'s ethics responds directly to Plato\'s Republic. Understanding Plato\'s theory of Forms, his account of justice, and his view that virtue requires knowledge of the Forms is essential for grasping how Aristotle transforms these ideas. Aristotle\'s virtue ethics emerges from critiquing and modifying Platonic ethics, so you need to understand what he\'s responding to.'
    },
    {
      work: 'Plato: Meno',
      concepts: ['Virtue and knowledge', 'Can virtue be taught?', 'The relationship between knowledge and virtue'],
      why: 'The Meno raises the fundamental question of whether virtue can be taught, which Aristotle addresses in his ethics. Understanding Plato\'s exploration of virtue, knowledge, and teaching provides the context for Aristotle\'s alternative account of virtue as developed through habituation rather than teaching.'
    },
    {
      work: 'Plato: Phaedo',
      concepts: ['The soul and virtue', 'Immortality and ethics', 'The relationship between soul and body'],
      why: 'The Phaedo presents Plato\'s view of the soul and its relationship to virtue and the good life. Aristotle\'s account of the soul in De Anima and his ethics respond to Platonic psychology, so understanding the Phaedo provides essential background for Aristotle\'s alternative account.'
    }
  ],
  'Aristotle: Metaphysics': [
    {
      work: 'Plato: Republic',
      concepts: ['Theory of Forms', 'The Form of the Good', 'The relationship between Forms and particulars'],
      why: 'Aristotle\'s Metaphysics is fundamentally a critique and transformation of Plato\'s theory of Forms. You cannot understand Aristotle\'s account of substance, form, and matter without understanding what he\'s critiquing. The Republic introduces the theory of Forms that Aristotle rejects, arguing that forms exist in particulars rather than separately.'
    },
    {
      work: 'Plato: Parmenides',
      concepts: ['Problems with the theory of Forms', 'The third man argument', 'Problems of participation'],
      why: 'The Parmenides contains Plato\'s own critique of the theory of Forms, including the famous "third man argument" that Aristotle develops. Understanding these problems is crucial for seeing why Aristotle develops his alternative metaphysics where forms exist in matter rather than separately.'
    },
    {
      work: 'Plato: Sophist',
      concepts: ['Being and non-being', 'The interweaving of Forms', 'Problems of predication'],
      why: 'The Sophist addresses fundamental questions about being, non-being, and how Forms relate to each other. Aristotle\'s Metaphysics develops these themes, so understanding the Sophist provides essential background for Aristotle\'s account of being qua being and substance.'
    },
    {
      work: 'Aristotle: Nicomachean Ethics',
      concepts: ['Substance and essence', 'The relationship between form and matter in ethics', 'Actuality and potentiality'],
      why: 'The Metaphysics develops the metaphysical foundations presupposed in the Ethics. Understanding how Aristotle thinks about substance, essence, form, and matter in the Ethics provides the ethical context for the more abstract metaphysical investigations. The Ethics shows how these metaphysical concepts apply to human life.'
    }
  ],
  'Aristotle: Poetics': [
    {
      work: 'Plato: Republic',
      concepts: ['Mimesis (imitation)', 'The critique of poetry', 'The relationship between art and knowledge'],
      why: 'Aristotle\'s Poetics responds directly to Plato\'s critique of poetry in the Republic. Understanding why Plato banished poets and his theory of mimesis is essential for grasping how Aristotle defends poetry and develops his own theory of art. The Poetics transforms Platonic aesthetics.'
    },
    {
      work: 'Plato: Ion',
      concepts: ['Poetry as inspiration vs. knowledge', 'The rhapsode\'s lack of knowledge'],
      why: 'The Ion argues that poetry is not knowledge but inspiration. Aristotle\'s Poetics responds by developing a theory of poetry as a techne (art based on knowledge) with its own principles and methods. Understanding the Ion provides the context for Aristotle\'s alternative account.'
    }
  ],
  'Aristotle: Politics': [
    {
      work: 'Plato: Republic',
      concepts: ['The ideal state', 'Justice and the state', 'The role of education', 'Philosopher-kings'],
      why: 'Aristotle\'s Politics responds extensively to Plato\'s Republic. Understanding Plato\'s vision of the ideal state, his account of justice, and his educational system is essential for grasping how Aristotle develops his alternative political theory, including his critique of the Republic and his own account of constitutions.'
    },
    {
      work: 'Plato: Laws',
      concepts: ['The second-best state', 'The rule of law', 'Mixed constitutions'],
      why: 'The Laws presents Plato\'s more practical political vision. Aristotle\'s Politics engages with these ideas, especially the concept of mixed constitutions and the rule of law. Understanding the Laws provides context for Aristotle\'s development of these themes.'
    },
    {
      work: 'Aristotle: Nicomachean Ethics',
      concepts: ['Virtue and the good life', 'The relationship between individual and political good', 'Practical wisdom'],
      why: 'The Politics is the continuation of the Ethics, showing how the good life discussed individually in the Ethics is achieved collectively in the polis. You cannot understand Aristotle\'s political theory without understanding his ethical framework, as politics is the extension of ethics to the collective level.'
    }
  ],,

  // Plotinus requires Plato, Aristotle, and other foundational works
  'Plotinus: Enneads': [
    {
      work: 'Plato: Republic',
      concepts: ['Theory of Forms', 'The Form of the Good', 'The One', 'The ascent of the soul'],
      why: 'Plotinus develops and systematizes Platonic philosophy, especially the theory of Forms and the Form of the Good. Understanding Plato\'s Republic is essential for grasping how Plotinus transforms Platonic metaphysics into Neoplatonism.'
    },
    {
      work: 'Plato: Parmenides',
      concepts: ['The One', 'The relationship between the One and the Many', 'Problems of participation'],
      why: 'The Parmenides discusses the One, which becomes central to Plotinus\'s philosophy. Plotinus develops the One as the first principle, beyond being, which emanates everything. Understanding the Parmenides is crucial for grasping Plotinus\'s metaphysics.'
    },
    {
      work: 'Plato: Timaeus',
      concepts: ['The Demiurge', 'World-Soul', 'Emanation', 'The relationship between the intelligible and sensible'],
      why: 'The Timaeus presents a cosmology of emanation from the divine to the material world, which Plotinus develops into his full emanationist system. Understanding the Timaeus is essential for grasping how Plotinus conceives the relationship between the One, Intellect, Soul, and Matter.'
    },
    {
      work: 'Aristotle: Metaphysics',
      concepts: ['The unmoved mover', 'Actuality and potentiality', 'Substance', 'Being qua being'],
      why: 'Plotinus synthesizes Platonic and Aristotelian metaphysics. Understanding Aristotle\'s account of the unmoved mover, actuality and potentiality, and substance provides essential background for how Plotinus develops his emanationist system.'
    },
    {
      work: 'Parmenides: On Nature',
      concepts: ['The One', 'Being', 'Unity of reality'],
      why: 'Parmenides\' concept of the One as being influenced Plotinus\'s development of the One as the first principle. Understanding Parmenides is crucial for grasping the philosophical tradition Plotinus inherits and transforms.'
    }
  ],,

  // More Plato dialogues
  'Plato: Timaeus': [
    {
      work: 'Plato: Republic',
      concepts: ['Theory of Forms', 'The Form of the Good'],
      why: 'The Timaeus develops the cosmology and physics that complement the Republic\'s political and ethical philosophy. Understanding the Theory of Forms from the Republic is essential for grasping how the Demiurge creates the cosmos using Forms as models.'
    }
  ],
  'Plato: Sophist': [
    {
      work: 'Plato: Parmenides',
      concepts: ['The problem of non-being', 'Problems of participation'],
      why: 'The Sophist addresses the problem of non-being raised in the Parmenides. Understanding the Parmenides provides essential background for how the Sophist solves the problem of non-being through the concept of difference.'
    }
  ],
  'Plato: Statesman': [
    {
      work: 'Plato: Sophist',
      concepts: ['Method of division', 'The relationship between knowledge and definition'],
      why: 'The Statesman uses the method of division developed in the Sophist. Understanding the Sophist\'s method is essential for grasping how the Statesman defines the true statesman.'
    }
  ],
  'Plato: Laws': [
    {
      work: 'Plato: Republic',
      concepts: ['The ideal state', 'Justice', 'Education'],
      why: 'The Laws presents the "second-best state" as a practical alternative to the ideal Republic. Understanding the Republic\'s vision is essential for grasping how the Laws modifies it for practical implementation.'
    }
  ],,

  // More Aristotle works
  'Aristotle: Physics': [
    {
      work: 'Plato: Timaeus',
      concepts: ['The Demiurge', 'Creation', 'The relationship between the intelligible and sensible'],
      why: 'Aristotle\'s Physics responds to Platonic cosmology, especially the Timaeus. Understanding Plato\'s account of creation and the relationship between Forms and the material world provides context for Aristotle\'s alternative account of nature and change.'
    }
  ],
  'Aristotle: On the Soul (De Anima)': [
    {
      work: 'Plato: Phaedo',
      concepts: ['The soul', 'Immortality', 'The relationship between soul and body'],
      why: 'Aristotle\'s De Anima responds to Platonic psychology, especially the Phaedo\'s account of the soul. Understanding Plato\'s view of the soul as separate from the body provides context for Aristotle\'s alternative account where the soul is the form of the body.'
    },
    {
      work: 'Aristotle: Metaphysics',
      concepts: ['Form and matter', 'Actuality and potentiality'],
      why: 'De Anima applies the metaphysical concepts of form and matter, actuality and potentiality to the soul. Understanding these concepts from the Metaphysics is essential for grasping Aristotle\'s account of the soul.'
    }
  ],
};