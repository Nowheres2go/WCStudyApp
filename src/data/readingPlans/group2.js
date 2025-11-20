// Reading Plans: Group 2 (aristotle_nietzsche_hegel)
export const readingPlans = {
  'aristotle': {
    targetThinker: 'aristotle',
    targetThinkerName: 'Aristotle',
    description: 'A comprehensive reading path to understand Aristotle\'s philosophy, from his Platonic foundations through his systematic development of logic, metaphysics, ethics, and natural philosophy.',
    sections: [
      {
        id: 'foundations_plato',
        title: 'I — Platonic Foundations',
        goal: 'Understand the philosophical context from which Aristotle emerged, particularly his relationship to Plato and the Academy.',
        thinkers: [
          {
            thinkerId: 'plato',
            thinkerName: 'Plato',
            works: [
              {
                title: 'Republic (especially Books V-VII)',
                keyConcepts: ['Theory of Forms', 'The Good', 'Knowledge vs. Opinion', 'The Divided Line'],
                connectionToTarget: 'Aristotle\'s critique of Forms begins here; his hylomorphism responds to Plato\'s separation of Forms from particulars',
                readingOrder: 1
              },
              {
                title: 'Parmenides',
                keyConcepts: ['Critique of Forms', 'Third Man Argument', 'Participation problem'],
                connectionToTarget: 'Plato\'s own critique of Forms anticipates Aristotle\'s objections',
                readingOrder: 2
              },
              {
                title: 'Timaeus',
                keyConcepts: ['Cosmology', 'Demiurge', 'World-Soul'],
                connectionToTarget: 'Aristotle\'s cosmology and natural philosophy respond to Timaeus',
                readingOrder: 3
              }
            ],
            concepts: ['Theory of Forms', 'The Good', 'Participation'],
            connectionToTarget: 'Aristotle\'s entire philosophy can be seen as a systematic response to and transformation of Platonism'
          }
        ]
      },
      {
        id: 'logic_organon',
        title: 'II — The Organon: Logic and Method',
        goal: 'Master Aristotle\'s logical system, which provides the foundation for all his other works.',
        thinkers: [
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'Categories',
                keyConcepts: ['Substance', 'Quality', 'Quantity', 'Relation', 'Primary vs. Secondary substance'],
                connectionToTarget: 'Foundation of Aristotle\'s ontology; distinguishes individual substances from universals',
                readingOrder: 4
              },
              {
                title: 'On Interpretation',
                keyConcepts: ['Propositions', 'Truth and falsity', 'Contradiction'],
                connectionToTarget: 'Establishes the logic of propositions',
                readingOrder: 5
              },
              {
                title: 'Prior Analytics',
                keyConcepts: ['Syllogism', 'Deduction', 'Three figures', 'Modal logic'],
                connectionToTarget: 'The syllogistic system - Aristotle\'s greatest logical achievement',
                readingOrder: 6
              },
              {
                title: 'Posterior Analytics',
                keyConcepts: ['Demonstration', 'Scientific knowledge', 'First principles', 'Induction'],
                connectionToTarget: 'How we achieve scientific knowledge through demonstration from first principles',
                readingOrder: 7
              },
              {
                title: 'Topics',
                keyConcepts: ['Dialectic', 'Topoi (commonplaces)', 'Probable reasoning'],
                connectionToTarget: 'Method for probable reasoning and dialectical argument',
                readingOrder: 8
              },
              {
                title: 'Sophistical Refutations',
                keyConcepts: ['Fallacies', 'Sophisms', 'How to avoid errors in reasoning'],
                connectionToTarget: 'How to identify and avoid logical fallacies',
                readingOrder: 9
              }
            ],
            concepts: ['Syllogism', 'Demonstration', 'Substance', 'Scientific knowledge'],
            connectionToTarget: 'The Organon provides the logical and methodological foundation for all of Aristotle\'s investigations'
          }
        ]
      },
      {
        id: 'metaphysics',
        title: 'III — Metaphysics: Being and Substance',
        goal: 'Understand Aristotle\'s fundamental ontology: substance, form and matter, actuality and potentiality, the unmoved mover.',
        thinkers: [
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'Metaphysics (Books I, IV, VII-IX, XII)',
                keyConcepts: ['Being qua being', 'Substance', 'Form and matter (hylomorphism)', 'Actuality and potentiality', 'The unmoved mover', 'Theology'],
                connectionToTarget: 'The core of Aristotle\'s metaphysics: what is being? What is substance? How do things change?',
                readingOrder: 10
              }
            ],
            concepts: ['Substance', 'Hylomorphism', 'Actuality and Potentiality', 'The Unmoved Mover'],
            connectionToTarget: 'Aristotle\'s metaphysics provides the ontological foundation for his physics, psychology, and ethics'
          }
        ]
      },
      {
        id: 'natural_philosophy',
        title: 'IV — Natural Philosophy: Physics and Biology',
        goal: 'Understand Aristotle\'s account of nature, change, motion, and living things.',
        thinkers: [
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'Physics (Books I-II, VIII)',
                keyConcepts: ['Nature', 'Four causes (material, formal, efficient, final)', 'Motion', 'Time', 'Place', 'The Prime Mover'],
                connectionToTarget: 'Aristotle\'s account of natural change and motion',
                readingOrder: 11
              },
              {
                title: 'On the Soul (De Anima)',
                keyConcepts: ['Soul as form of body', 'Nutritive, sensitive, and rational souls', 'Faculties', 'Active and passive intellect'],
                connectionToTarget: 'Aristotle\'s psychology: the soul as the form of the living body',
                readingOrder: 12
              },
              {
                title: 'Parts of Animals (selections)',
                keyConcepts: ['Teleology in nature', 'Biological explanation'],
                connectionToTarget: 'How final causes operate in biological explanation',
                readingOrder: 13
              }
            ],
            concepts: ['Four Causes', 'Nature', 'Soul', 'Teleology'],
            connectionToTarget: 'Aristotle\'s natural philosophy emphasizes teleology and the importance of final causes'
          }
        ]
      },
      {
        id: 'ethics',
        title: 'V — Ethics: The Good Life',
        goal: 'Understand Aristotle\'s account of human flourishing, virtue, and the best life.',
        thinkers: [
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'Nicomachean Ethics',
                keyConcepts: ['Eudaimonia (happiness/flourishing)', 'Virtue (arete)', 'The mean', 'Practical wisdom (phronesis)', 'Theoretical vs. practical life', 'Friendship', 'Justice'],
                connectionToTarget: 'Aristotle\'s complete account of ethics: what is the good life? How do we achieve it?',
                readingOrder: 14
              },
              {
                title: 'Politics (Books I, III, VII-VIII)',
                keyConcepts: ['Human as political animal', 'The polis', 'Constitutions', 'The best state', 'Education'],
                connectionToTarget: 'Ethics requires politics: the good life is achieved in community',
                readingOrder: 15
              }
            ],
            concepts: ['Eudaimonia', 'Virtue', 'The Mean', 'Practical Wisdom', 'The Political Animal'],
            connectionToTarget: 'Ethics and politics are inseparable: human flourishing requires the right kind of community'
          }
        ]
      },
      {
        id: 'poetics_rhetoric',
        title: 'VI — Poetics and Rhetoric: Art and Persuasion',
        goal: 'Understand Aristotle\'s accounts of art, poetry, and persuasive speech.',
        thinkers: [
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'Poetics',
                keyConcepts: ['Tragedy', 'Catharsis', 'Plot (mythos)', 'Character', 'Mimesis'],
                connectionToTarget: 'Aristotle\'s theory of tragedy and poetry',
                readingOrder: 16
              },
              {
                title: 'Rhetoric (Books I-II)',
                keyConcepts: ['Three modes of persuasion (ethos, pathos, logos)', 'Topics', 'The enthymeme'],
                connectionToTarget: 'The art of persuasive speech',
                readingOrder: 17
              }
            ],
            concepts: ['Catharsis', 'Mimesis', 'Ethos, Pathos, Logos'],
            connectionToTarget: 'Art and rhetoric as important human activities that contribute to the good life'
          }
        ]
      }
    ],
    readingTips: [
      'Read the Organon first - it provides the logical foundation for understanding all of Aristotle\'s other works',
      'Pay attention to how Aristotle transforms Platonic concepts (Forms become form-in-matter, the Good becomes the Unmoved Mover)',
      'Track the concept of substance throughout - it\'s central to metaphysics, physics, and ethics',
      'Notice how Aristotle\'s method differs from Plato\'s: he starts from common opinions and works toward first principles',
      'Understand the four causes - they appear throughout all of Aristotle\'s works',
      'See how ethics and politics are connected - the good life requires the right kind of community'
    ],
    exercises: [
      {
        afterSection: 'logic_organon',
        task: 'Construct three valid syllogisms, one in each figure. Explain why each is valid.'
      },
      {
        afterSection: 'metaphysics',
        task: 'Compare Aristotle\'s account of substance with Plato\'s Theory of Forms. How does hylomorphism solve problems with Forms?'
      },
      {
        afterSection: 'natural_philosophy',
        task: 'Explain how the four causes apply to a natural phenomenon (e.g., an acorn becoming an oak tree).'
      },
      {
        afterSection: 'ethics',
        task: 'Choose a virtue and explain how it is a mean between two extremes. Give examples of the deficiency and excess.'
      }
    ]
  },

  'nietzsche': {
    targetThinker: 'nietzsche',
    targetThinkerName: 'Friedrich Nietzsche',
    description: 'From Schopenhauer and the Greeks to Nietzsche\'s revaluation of all values — understanding the will to power, the Übermensch, and eternal recurrence',
    sections: [
      {
        id: 'greek_foundations',
        title: 'I — Greek Foundations: Tragedy and Philosophy',
        goal: 'Understand the Greek world that Nietzsche idealizes and critiques — tragedy, philosophy, and the birth of Western thought.',
        thinkers: [
          {
            thinkerId: 'greek_tragedy',
            thinkerName: 'Greek Tragedy',
            works: [
              {
                title: 'Oedipus Rex (Sophocles)',
                keyConcepts: ['Fate', 'Hubris', 'The tragic hero', 'Suffering and wisdom'],
                connectionToTarget: 'Nietzsche\'s concept of tragic wisdom and affirmation of life',
                readingOrder: 1
              },
              {
                title: 'The Bacchae (Euripides)',
                keyConcepts: ['Dionysian ecstasy', 'The conflict between order and chaos'],
                connectionToTarget: 'Nietzsche\'s distinction between Apollonian and Dionysian',
                readingOrder: 2
              }
            ],
            concepts: ['Tragedy', 'Dionysian', 'Apollonian'],
            connectionToTarget: 'Nietzsche\'s Birth of Tragedy analyzes Greek tragedy as the synthesis of Apollonian and Dionysian'
          },
          {
            thinkerId: 'plato',
            thinkerName: 'Plato',
            works: [
              {
                title: 'Republic',
                keyConcepts: ['Theory of Forms', 'The Good', 'Rationalism'],
                connectionToTarget: 'Nietzsche critiques Platonic rationalism and the "true world"',
                readingOrder: 3
              }
            ],
            concepts: ['Rationalism', 'The "true world"'],
            connectionToTarget: 'Nietzsche sees Plato as the origin of the "true world" that he seeks to overcome'
          }
        ]
      },
      {
        id: 'schopenhauer',
        title: 'II — Schopenhauer: The Will and Pessimism',
        goal: 'Understand Schopenhauer\'s philosophy of the will, which Nietzsche transforms into the will to power.',
        thinkers: [
          {
            thinkerId: 'schopenhauer',
            thinkerName: 'Arthur Schopenhauer',
            works: [
              {
                title: 'The World as Will and Representation',
                keyConcepts: ['The will as thing-in-itself', 'Pessimism', 'The denial of the will', 'Suffering'],
                connectionToTarget: 'Nietzsche transforms Schopenhauer\'s will into will to power and affirms life instead of denying it',
                readingOrder: 4
              }
            ],
            concepts: ['The will', 'Pessimism', 'The denial of the will'],
            connectionToTarget: 'Nietzsche\'s philosophy is fundamentally a response to Schopenhauer\'s pessimism'
          }
        ]
      },
      {
        id: 'kant_hegel',
        title: 'III — Kant and Hegel: The Tradition Nietzsche Overcomes',
        goal: 'Understand the philosophical tradition that Nietzsche critiques — rationalism, morality, and the dialectic.',
        thinkers: [
          {
            thinkerId: 'kant',
            thinkerName: 'Immanuel Kant',
            works: [
              {
                title: 'Critique of Pure Reason',
                keyConcepts: ['The categorical imperative', 'Moral autonomy', 'Duty'],
                connectionToTarget: 'Nietzsche critiques Kantian morality as life-denying',
                readingOrder: 5
              }
            ],
            concepts: ['Moral autonomy', 'The categorical imperative'],
            connectionToTarget: 'Nietzsche sees Kantian morality as the culmination of slave morality'
          },
          {
            thinkerId: 'hegel',
            thinkerName: 'G.W.F. Hegel',
            works: [
              {
                title: 'Phenomenology of Spirit',
                keyConcepts: ['Dialectic', 'The absolute', 'Historical development'],
                connectionToTarget: 'Nietzsche critiques Hegel\'s historical optimism and dialectic',
                readingOrder: 6
              }
            ],
            concepts: ['Dialectic', 'Historical progress'],
            connectionToTarget: 'Nietzsche rejects Hegel\'s account of historical progress and the absolute'
          }
        ]
      },
      {
        id: 'nietzsche_early',
        title: 'IV — Nietzsche\'s Early Works: The Birth of Tragedy',
        goal: 'Understand Nietzsche\'s first major work and his analysis of Greek tragedy.',
        thinkers: [
          {
            thinkerId: 'nietzsche',
            thinkerName: 'Friedrich Nietzsche',
            works: [
              {
                title: 'The Birth of Tragedy',
                keyConcepts: ['Apollonian and Dionysian', 'Tragic wisdom', 'The death of tragedy', 'Socratic rationalism'],
                connectionToTarget: 'Nietzsche\'s first major work establishes his distinction between Apollonian and Dionysian',
                readingOrder: 7
              },
              {
                title: 'Untimely Meditations',
                keyConcepts: ['The uses and disadvantages of history', 'Schopenhauer as educator'],
                connectionToTarget: 'Nietzsche\'s early critique of modern culture and education',
                readingOrder: 8
              }
            ],
            concepts: ['Apollonian and Dionysian', 'Tragic wisdom'],
            connectionToTarget: 'Nietzsche\'s early works establish the foundation for his later philosophy'
          }
        ]
      },
      {
        id: 'nietzsche_middle',
        title: 'V — Nietzsche\'s Middle Period: Human, All Too Human',
        goal: 'Understand Nietzsche\'s transition to a more critical, scientific approach.',
        thinkers: [
          {
            thinkerId: 'nietzsche',
            thinkerName: 'Friedrich Nietzsche',
            works: [
              {
                title: 'Human, All Too Human',
                keyConcepts: ['Free spirit', 'The critique of metaphysics', 'Psychology of morality'],
                connectionToTarget: 'Nietzsche\'s transition to a more critical, psychological approach',
                readingOrder: 9
              },
              {
                title: 'The Gay Science',
                keyConcepts: ['The death of God', 'Eternal recurrence', 'The free spirit', 'Amor fati'],
                connectionToTarget: 'Nietzsche introduces eternal recurrence and the death of God',
                readingOrder: 10
              }
            ],
            concepts: ['Free spirit', 'The death of God', 'Eternal recurrence'],
            connectionToTarget: 'Nietzsche\'s middle period establishes key concepts for his mature philosophy'
          }
        ]
      },
      {
        id: 'nietzsche_mature',
        title: 'VI — Nietzsche\'s Mature Works: Zarathustra and Beyond',
        goal: 'Understand Nietzsche\'s mature philosophy — the Übermensch, will to power, and revaluation of values.',
        thinkers: [
          {
            thinkerId: 'nietzsche',
            thinkerName: 'Friedrich Nietzsche',
            works: [
              {
                title: 'Thus Spoke Zarathustra',
                keyConcepts: ['The Übermensch', 'Eternal recurrence', 'The will to power', 'The death of God', 'The last man'],
                connectionToTarget: 'Nietzsche\'s most important work, presenting his vision of the Übermensch and eternal recurrence',
                readingOrder: 11
              },
              {
                title: 'Beyond Good and Evil',
                keyConcepts: ['Will to power', 'Master and slave morality', 'The revaluation of values', 'Perspectivism'],
                connectionToTarget: 'Nietzsche\'s systematic presentation of his philosophy',
                readingOrder: 12
              },
              {
                title: 'On the Genealogy of Morals',
                keyConcepts: ['Genealogy', 'Master and slave morality', 'Ressentiment', 'Bad conscience', 'The ascetic ideal'],
                connectionToTarget: 'Nietzsche\'s genealogical analysis of the origins of morality',
                readingOrder: 13
              },
              {
                title: 'Twilight of the Idols',
                keyConcepts: ['The critique of the "true world"', 'The problem of Socrates', 'What the Germans lack'],
                connectionToTarget: 'Nietzsche\'s final critique of the philosophical tradition',
                readingOrder: 14
              },
              {
                title: 'The Antichrist',
                keyConcepts: ['The critique of Christianity', 'The revaluation of Christian values'],
                connectionToTarget: 'Nietzsche\'s most direct attack on Christianity',
                readingOrder: 15
              },
              {
                title: 'Ecce Homo',
                keyConcepts: ['Nietzsche\'s autobiography', 'How one becomes what one is'],
                connectionToTarget: 'Nietzsche\'s final work, his autobiography and self-interpretation',
                readingOrder: 16
              }
            ],
            concepts: ['The Übermensch', 'Will to power', 'Eternal recurrence', 'Master and slave morality', 'Revaluation of values'],
            connectionToTarget: 'Nietzsche\'s mature works present his complete philosophy'
          }
        ]
      }
    ],
    readingTips: [
      'Read Schopenhauer first — Nietzsche\'s philosophy is fundamentally a response to Schopenhauer\'s pessimism',
      'Understand the Greek world — Nietzsche idealizes Greek tragedy and critiques Socratic rationalism',
      'Track the development of Nietzsche\'s thought — from The Birth of Tragedy to Ecce Homo',
      'Pay attention to Nietzsche\'s style — he uses aphorisms, poetry, and polemic deliberately',
      'Understand the will to power — it\'s not just about domination but about all forms of life-affirmation',
      'See how Nietzsche critiques the entire Western tradition — from Plato to Christianity to modern morality'
    ],
    exercises: [
      {
        afterSection: 'schopenhauer',
        task: 'Compare Schopenhauer\'s account of the will with Nietzsche\'s will to power. How does Nietzsche transform Schopenhauer?'
      },
      {
        afterSection: 'nietzsche_mature',
        task: 'Explain the concept of the Übermensch. How does it differ from the "last man"?'
      },
      {
        afterSection: 'nietzsche_mature',
        task: 'Analyze Nietzsche\'s genealogy of morals. How does he explain the origins of slave morality?'
      }
    ]
  },

  'hegel': {
    targetThinker: 'hegel',
    targetThinkerName: 'G.W.F. Hegel',
    description: 'From Kant and Spinoza to Hegel\'s absolute idealism — understanding the dialectic, spirit, and the development of consciousness',
    sections: [
      {
        id: 'kant_foundation',
        title: 'I — Kant: The Foundation Hegel Transforms',
        goal: 'Understand Kant\'s critical philosophy, which Hegel transforms into absolute idealism.',
        thinkers: [
          {
            thinkerId: 'kant',
            thinkerName: 'Immanuel Kant',
            works: [
              {
                title: 'Critique of Pure Reason',
                keyConcepts: ['Transcendental idealism', 'The categories', 'Phenomena and noumena', 'The limits of knowledge'],
                connectionToTarget: 'Hegel overcomes Kant\'s distinction between phenomena and noumena through absolute idealism',
                readingOrder: 1
              },
              {
                title: 'Critique of Practical Reason',
                keyConcepts: ['The categorical imperative', 'Moral autonomy', 'Freedom'],
                connectionToTarget: 'Hegel develops Kant\'s account of freedom into his account of spirit',
                readingOrder: 2
              }
            ],
            concepts: ['Transcendental idealism', 'The categories', 'Freedom'],
            connectionToTarget: 'Hegel\'s philosophy is fundamentally a transformation of Kant\'s critical philosophy'
          }
        ]
      },
      {
        id: 'spinoza',
        title: 'II — Spinoza: Substance and Monism',
        goal: 'Understand Spinoza\'s monism, which influences Hegel\'s absolute idealism.',
        thinkers: [
          {
            thinkerId: 'spinoza',
            thinkerName: 'Baruch Spinoza',
            works: [
              {
                title: 'Ethics',
                keyConcepts: ['Substance monism', 'God/Nature', 'Determinism', 'Freedom through understanding necessity'],
                connectionToTarget: 'Hegel develops Spinoza\'s monism into absolute idealism',
                readingOrder: 3
              }
            ],
            concepts: ['Substance monism', 'God/Nature', 'Freedom and necessity'],
            connectionToTarget: 'Hegel transforms Spinoza\'s substance into spirit'
          }
        ]
      },
      {
        id: 'fichte_schelling',
        title: 'III — Fichte and Schelling: German Idealism',
        goal: 'Understand the development of German idealism between Kant and Hegel.',
        thinkers: [
          {
            thinkerId: 'fichte',
            thinkerName: 'Johann Gottlieb Fichte',
            works: [
              {
                title: 'Science of Knowledge (Wissenschaftslehre)',
                keyConcepts: ['The absolute I', 'The not-I', 'The dialectic of positing'],
                connectionToTarget: 'Hegel develops Fichte\'s dialectic into his own systematic dialectic',
                readingOrder: 4
              }
            ],
            concepts: ['The absolute I', 'Dialectic'],
            connectionToTarget: 'Hegel transforms Fichte\'s subjective idealism into absolute idealism'
          },
          {
            thinkerId: 'schelling',
            thinkerName: 'Friedrich Schelling',
            works: [
              {
                title: 'System of Transcendental Idealism',
                keyConcepts: ['Absolute identity', 'The philosophy of nature', 'Art as the organ of philosophy'],
                connectionToTarget: 'Hegel develops Schelling\'s absolute identity into his account of the absolute',
                readingOrder: 5
              }
            ],
            concepts: ['Absolute identity', 'The philosophy of nature'],
            connectionToTarget: 'Hegel critiques and develops Schelling\'s account of the absolute'
          }
        ]
      },
      {
        id: 'hegel_phenomenology',
        title: 'IV — Hegel\'s Phenomenology of Spirit',
        goal: 'Understand Hegel\'s first major work and the development of consciousness.',
        thinkers: [
          {
            thinkerId: 'hegel',
            thinkerName: 'G.W.F. Hegel',
            works: [
              {
                title: 'Phenomenology of Spirit',
                keyConcepts: ['The development of consciousness', 'Master-slave dialectic', 'The unhappy consciousness', 'Absolute knowledge', 'The dialectical method'],
                connectionToTarget: 'Hegel\'s most important work, showing the development of consciousness to absolute knowledge',
                readingOrder: 6
              }
            ],
            concepts: ['Dialectic', 'The development of spirit', 'Absolute knowledge'],
            connectionToTarget: 'The Phenomenology shows how consciousness develops to absolute knowledge through dialectic'
          }
        ]
      },
      {
        id: 'hegel_logic',
        title: 'V — Hegel\'s Science of Logic',
        goal: 'Understand Hegel\'s systematic logic and the structure of the absolute.',
        thinkers: [
          {
            thinkerId: 'hegel',
            thinkerName: 'G.W.F. Hegel',
            works: [
              {
                title: 'Science of Logic',
                keyConcepts: ['Being, Nothing, Becoming', 'Essence and appearance', 'The Concept', 'The absolute idea'],
                connectionToTarget: 'Hegel\'s systematic presentation of the logical structure of the absolute',
                readingOrder: 7
              }
            ],
            concepts: ['The dialectical method', 'The Concept', 'The absolute idea'],
            connectionToTarget: 'The Science of Logic presents the logical structure underlying the Phenomenology'
          }
        ]
      },
      {
        id: 'hegel_philosophy_right',
        title: 'VI — Hegel\'s Philosophy of Right',
        goal: 'Understand Hegel\'s political philosophy and the realization of freedom in the state.',
        thinkers: [
          {
            thinkerId: 'hegel',
            thinkerName: 'G.W.F. Hegel',
            works: [
              {
                title: 'Elements of the Philosophy of Right',
                keyConcepts: ['Abstract right', 'Morality', 'Ethical life (Sittlichkeit)', 'The state', 'World history'],
                connectionToTarget: 'Hegel\'s account of how freedom is realized in the modern state',
                readingOrder: 8
              }
            ],
            concepts: ['Abstract right', 'Morality', 'Ethical life', 'The state'],
            connectionToTarget: 'Hegel shows how freedom is realized through the development from abstract right to the state'
          }
        ]
      },
      {
        id: 'hegel_lectures',
        title: 'VII — Hegel\'s Lectures: History, Art, Religion, Philosophy',
        goal: 'Understand Hegel\'s accounts of history, art, religion, and philosophy as forms of absolute spirit.',
        thinkers: [
          {
            thinkerId: 'hegel',
            thinkerName: 'G.W.F. Hegel',
            works: [
              {
                title: 'Lectures on the Philosophy of History',
                keyConcepts: ['World history', 'The cunning of reason', 'The development of freedom', 'The end of history'],
                connectionToTarget: 'Hegel\'s account of history as the development of freedom',
                readingOrder: 9
              },
              {
                title: 'Lectures on Aesthetics',
                keyConcepts: ['Art as form of absolute spirit', 'The end of art', 'Symbolic, classical, and romantic art'],
                connectionToTarget: 'Hegel\'s account of art as a form of absolute spirit',
                readingOrder: 10
              },
              {
                title: 'Lectures on the Philosophy of Religion',
                keyConcepts: ['Religion as form of absolute spirit', 'The relationship between religion and philosophy'],
                connectionToTarget: 'Hegel\'s account of religion as a form of absolute spirit',
                readingOrder: 11
              }
            ],
            concepts: ['Absolute spirit', 'World history', 'The end of art', 'The relationship between religion and philosophy'],
            connectionToTarget: 'Hegel shows how art, religion, and philosophy are forms of absolute spirit'
          }
        ]
      }
    ],
    readingTips: [
      'Read Kant first — Hegel\'s philosophy is fundamentally a transformation of Kant\'s critical philosophy',
      'Understand the dialectic — it\'s the method that structures all of Hegel\'s thought',
      'Track the development of spirit — from consciousness to absolute knowledge',
      'Pay attention to Hegel\'s systematic approach — everything is connected',
      'Understand the relationship between logic and reality — for Hegel, logic is the structure of reality',
      'See how Hegel overcomes Kant\'s limits — by showing how reason can know the absolute'
    ],
    exercises: [
      {
        afterSection: 'kant_foundation',
        task: 'Compare Kant\'s transcendental idealism with Hegel\'s absolute idealism. How does Hegel overcome Kant\'s limits?'
      },
      {
        afterSection: 'hegel_phenomenology',
        task: 'Explain the master-slave dialectic. How does it show the development of self-consciousness?'
      },
      {
        afterSection: 'hegel_logic',
        task: 'Explain how Being, Nothing, and Becoming are related through the dialectic.'
      }
    ]
  },
};
