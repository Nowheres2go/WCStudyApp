// Reading Plans: Structured reading paths to understand target thinkers
// Each plan provides a sequential reading order with key concepts and connections

export const readingPlans = {
  'jung': {
    targetThinker: 'jung',
    targetThinkerName: 'Carl Jung',
    description: 'From Plato to Kant — a full reading path focused on the ideas you must know to understand Jung "in maximum totality"',
    sections: [
      {
        id: 'foundations_greek',
        title: 'I — Foundations in Greek thought (metaphysics, myth, psyche)',
        goal: 'Learn the birth of Western ideas about soul, image, myth, soul-body duality, logos/mythos split.',
        thinkers: [
          {
            thinkerId: 'plato',
            thinkerName: 'Plato',
            works: [
              {
                title: 'Phaedo',
                keyConcepts: ['soul distinct', 'recollection', 'forms'],
                connectionToTarget: 'Forms → archetypes; soul ascent and individuation',
                readingOrder: 1
              },
              {
                title: 'Phaedrus',
                keyConcepts: ['tripartite soul', 'mythic psychology'],
                connectionToTarget: 'Soul structure, mythic narratives as features of psyche',
                readingOrder: 2
              },
              {
                title: 'Republic (Books VI–VII)',
                keyConcepts: ['Forms', 'philosopher-king', 'cave allegory'],
                connectionToTarget: 'Forms → archetypes; world of forms vs. image',
                readingOrder: 3
              },
              {
                title: 'Symposium',
                keyConcepts: ['eros as motivating soul\'s ascent'],
                connectionToTarget: 'Eros and individuation',
                readingOrder: 4
              },
              {
                title: 'Timaeus',
                keyConcepts: ['world-soul', 'ordering principle'],
                connectionToTarget: 'World-soul and archetypal ordering',
                readingOrder: 5
              }
            ],
            concepts: ['Theory of Forms', 'Soul ascent', 'Individuation', 'Archetypes'],
            connectionToTarget: 'Plato\'s Forms become Jung\'s archetypes; soul ascent maps to individuation'
          },
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'On the Soul (De Anima)',
                keyConcepts: ['soul as form', 'faculties', 'imagination (phantasia)'],
                connectionToTarget: 'Faculties (imagination, reason), role of myth/art',
                readingOrder: 6
              },
              {
                title: 'Poetics (selections)',
                keyConcepts: ['catharsis in art'],
                connectionToTarget: 'Role of myth/art in psychological catharsis',
                readingOrder: 7
              }
            ],
            concepts: ['Imagination', 'Catharsis'],
            connectionToTarget: 'Imagination and catharsis in psychological transformation'
          }
        ]
      },
      {
        id: 'neoplatonic',
        title: 'II — Hellenistic & Neoplatonic developments (soul, emanation, mysticism)',
        goal: 'See the maturation of a metaphysical psychology that directly prefigures Jungian metaphors (emanation, union).',
        thinkers: [
          {
            thinkerId: 'plotinus',
            thinkerName: 'Plotinus',
            works: [
              {
                title: 'Enneads (selected; especially I.6, V.1, V.8)',
                keyConcepts: ['The One', 'Nous', 'World-Soul', 'emanation', 'ascent of the soul'],
                connectionToTarget: 'Self as ultimate center, individuation as ascent/return',
                readingOrder: 8
              }
            ],
            concepts: ['The One', 'Emanation', 'Ascent'],
            connectionToTarget: 'Self as ultimate center, individuation as ascent/return to the One'
          }
        ]
      },
      {
        id: 'kant',
        title: 'VI — Kant (central pivot)',
        goal: 'The critical turn — how conditions of knowledge, categories, and the regulative idea set the stage for modern psychology and Jung\'s critique/appropriation.',
        thinkers: [
          {
            thinkerId: 'kant',
            thinkerName: 'Immanuel Kant',
            works: [
              {
                title: 'Critique of Pure Reason (Transcendental Aesthetic & Analytic)',
                keyConcepts: ['A priori forms', 'Phenomena vs. noumena', 'Regulative ideas'],
                connectionToTarget: 'Archetypes as regulative but non-empirical conditions; Self as regulative center',
                readingOrder: 9
              },
              {
                title: 'Critique of Practical Reason (selections)',
                keyConcepts: ['Moral law', 'Autonomy', 'Highest good'],
                connectionToTarget: 'Moral conscience, individuation\'s ethical dimension',
                readingOrder: 10
              }
            ],
            concepts: ['Regulative ideas', 'Phenomena and noumena'],
            connectionToTarget: 'Archetypes as regulative conditions of psychic contents; Self as regulative/constructive center'
          }
        ]
      },
      {
        id: 'german_idealism',
        title: 'VII — Post-Kantian German Idealism & Romanticism',
        goal: 'The idea of the world as mind/Spirit (Geist), aesthetics, mythopoesis, archetypal figures in culture.',
        thinkers: [
          {
            thinkerId: 'schelling',
            thinkerName: 'Schelling',
            works: [
              {
                title: 'Philosophical Inquiries into the Nature of Human Freedom',
                keyConcepts: ['Nature as visible spirit', 'Identity philosophy'],
                connectionToTarget: 'Nature/spirit unity and the unconscious as natural-spiritual realm',
                readingOrder: 11
              }
            ],
            concepts: ['Nature-spirit unity'],
            connectionToTarget: 'Jung explicitly engages Schelling on the unconscious as natural-spiritual realm'
          },
          {
            thinkerId: 'hegel',
            thinkerName: 'Hegel',
            works: [
              {
                title: 'Phenomenology of Spirit (selected passages)',
                keyConcepts: ['Dialectic', 'Development of Spirit', 'Historical unfolding'],
                connectionToTarget: 'Historical layers of psyche, cultural manifestations of archetypes',
                readingOrder: 12
              }
            ],
            concepts: ['Dialectic', 'Historical development'],
            connectionToTarget: 'Historical layers of psyche, cultural manifestations of archetypes'
          },
          {
            thinkerId: 'goethe',
            thinkerName: 'Goethe',
            works: [
              {
                title: 'Faust (Part I & key passages)',
                keyConcepts: ['Living image', 'Poetic-phenomenological approach', 'Symbolic drama of soul'],
                connectionToTarget: 'Goethe as model for integrative, symbolic approach (Jung admired Goethe)',
                readingOrder: 13
              }
            ],
            concepts: ['Symbolic approach'],
            connectionToTarget: 'Jung admired Goethe\'s integrative, symbolic approach'
          }
        ]
      },
      {
        id: 'nineteenth_century',
        title: 'VIII — 19th century precursors',
        goal: 'Empirical studies of myth, religion, and human behavior that influenced late 19th–early 20th century psychology.',
        thinkers: [
          {
            thinkerId: 'schopenhauer',
            thinkerName: 'Schopenhauer',
            works: [
              {
                title: 'The World as Will and Representation (selections)',
                keyConcepts: ['Will as metaphysical force', 'Primacy of the irrational'],
                connectionToTarget: 'Direct influence — Jung cites Schopenhauer on the unconscious will',
                readingOrder: 14
              }
            ],
            concepts: ['Unconscious will'],
            connectionToTarget: 'Jung cites Schopenhauer on the unconscious will and primacy of irrational ground'
          },
          {
            thinkerId: 'nietzsche',
            thinkerName: 'Nietzsche',
            works: [
              {
                title: 'The Birth of Tragedy',
                keyConcepts: ['Apollonian/Dionysian', 'Symbolism of the abyss'],
                connectionToTarget: 'Dionysian energies, shadow and heroic confrontation',
                readingOrder: 15
              },
              {
                title: 'Thus Spoke Zarathustra (selected)',
                keyConcepts: ['Death of God', 'Revaluation'],
                connectionToTarget: 'Shadow and heroic confrontation with the abyss',
                readingOrder: 16
              }
            ],
            concepts: ['Dionysian', 'Shadow'],
            connectionToTarget: 'Dionysian energies, shadow and heroic confrontation; Jung engages Nietzsche\'s critique'
          }
        ]
      },
      {
        id: 'psychoanalysis',
        title: 'IX — Foundations of modern psychology & psychoanalysis',
        goal: 'Understand Freud\'s model (so you can see where Jung departs) and the empirical-clinical backdrop.',
        thinkers: [
          {
            thinkerId: 'freud',
            thinkerName: 'Sigmund Freud',
            works: [
              {
                title: 'The Interpretation of Dreams',
                keyConcepts: ['Dream-work', 'Condensation', 'Displacement', 'Latent vs manifest content'],
                connectionToTarget: 'Jung starts within Freud\'s framework but diverges (collective unconscious, archetypes)',
                readingOrder: 17
              },
              {
                title: 'Three Essays on the Theory of Sexuality',
                keyConcepts: ['Drives/instincts'],
                connectionToTarget: 'Libido theory, unconscious processes',
                readingOrder: 18
              },
              {
                title: 'Beyond the Pleasure Principle',
                keyConcepts: ['Death drive', 'Repetition compulsion'],
                connectionToTarget: 'Jung diverges on collective unconscious, archetypes vs. personal complexes',
                readingOrder: 19
              }
            ],
            concepts: ['Unconscious', 'Libido', 'Dreams'],
            connectionToTarget: 'Jung starts within Freud\'s framework but diverges on collective unconscious and archetypes'
          }
        ]
      },
      {
        id: 'jung_primary',
        title: 'X — Jung\'s Primary Corpus',
        goal: 'Read Jung with the full intellectual tradition in mind.',
        thinkers: [
          {
            thinkerId: 'jung',
            thinkerName: 'Carl Jung',
            works: [
              {
                title: 'Symbols of Transformation',
                keyConcepts: ['Archetypes', 'Collective unconscious', 'Symbols'],
                connectionToTarget: 'The culmination of the reading path',
                readingOrder: 20
              },
              {
                title: 'The Archetypes and the Collective Unconscious',
                keyConcepts: ['Archetypes', 'Collective unconscious', 'Individuation'],
                connectionToTarget: 'The culmination of the reading path',
                readingOrder: 21
              },
              {
                title: 'Psychology and Alchemy',
                keyConcepts: ['Alchemy as symbolic map', 'Transformation', 'Individuation'],
                connectionToTarget: 'The culmination of the reading path',
                readingOrder: 22
              },
              {
                title: 'Mysterium Coniunctionis',
                keyConcepts: ['Coniunctio', 'Integration', 'Wholeness'],
                connectionToTarget: 'The culmination of the reading path',
                readingOrder: 23
              }
            ],
            concepts: ['Archetypes', 'Collective unconscious', 'Individuation', 'Shadow', 'Anima/Animus'],
            connectionToTarget: 'The culmination of the reading path'
          }
        ]
      }
    ],
    readingTips: [
      'Read slowly and take notes organized by concept (e.g., "soul/psyche," "symbol," "archetype," "individuation")',
      'After each major block, write a short essay (~1–2 pages) mapping the most important claims from those readings to a Jungian concept',
      'Keep a running glossary of terms and their evolution across thinkers',
      'Annotate Jung\'s texts while reading the preceding tradition: this will show you how Jung recombines older metaphysical and mythic notions into his psychological theory'
    ],
    exercises: [
      {
        afterSection: 'neoplatonic',
        task: 'Write a 1-2 page essay: "How Plotinus\'s One and Emanation map to Jung\'s Self and the process of individuation"'
      },
      {
        afterSection: 'kant',
        task: 'Compare Kant\'s regulative ideas with Jung\'s archetypes. How are they similar? How do they differ?'
      },
      {
        afterSection: 'psychoanalysis',
        task: 'Write an essay on where Jung departs from Freud and why, using concepts from the entire reading path'
      }
    ]
  },
  'kant': {
    targetThinker: 'kant',
    targetThinkerName: 'Immanuel Kant',
    description: 'From ancient philosophy through rationalism and empiricism to Kant\'s critical philosophy',
    sections: [
      {
        id: 'ancient_foundations',
        title: 'I — Ancient Foundations',
        goal: 'Understand the origins of Western philosophy and key concepts that Kant responds to.',
        thinkers: [
          {
            thinkerId: 'plato',
            thinkerName: 'Plato',
            works: [
              {
                title: 'Republic',
                keyConcepts: ['Theory of Forms', 'Knowledge vs. Opinion', 'The Good'],
                connectionToTarget: 'Kant responds to rationalist tradition; Forms → a priori knowledge',
                readingOrder: 1
              }
            ],
            concepts: ['Theory of Forms', 'Knowledge'],
            connectionToTarget: 'Kant transforms Platonic rationalism into critical philosophy'
          },
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'Metaphysics',
                keyConcepts: ['Substance', 'The four causes', 'Actuality and potentiality'],
                connectionToTarget: 'Kant\'s categories respond to Aristotelian logic and metaphysics',
                readingOrder: 2
              }
            ],
            concepts: ['Categories', 'Substance'],
            connectionToTarget: 'Kant\'s categories are a transformation of Aristotelian logic'
          }
        ]
      },
      {
        id: 'rationalism',
        title: 'II — Rationalism (Descartes, Spinoza, Leibniz)',
        goal: 'Understand the rationalist tradition that Kant critiques and transforms.',
        thinkers: [
          {
            thinkerId: 'descartes',
            thinkerName: 'Descartes',
            works: [
              {
                title: 'Meditations on First Philosophy',
                keyConcepts: ['The cogito', 'Methodological doubt', 'Mind-body dualism'],
                connectionToTarget: 'Kant critiques Descartes\'s dogmatic rationalism; transforms the cogito',
                readingOrder: 3
              }
            ],
            concepts: ['The cogito', 'Rationalism'],
            connectionToTarget: 'Kant critiques and transforms Cartesian rationalism'
          },
          {
            thinkerId: 'leibniz',
            thinkerName: 'Leibniz',
            works: [
              {
                title: 'Monadology',
                keyConcepts: ['Monads', 'Pre-established harmony', 'Principle of sufficient reason'],
                connectionToTarget: 'Kant responds to Leibniz\'s rationalism and principle of sufficient reason',
                readingOrder: 4
              }
            ],
            concepts: ['Monads', 'Rationalism'],
            connectionToTarget: 'Kant critiques Leibniz\'s dogmatic rationalism'
          }
        ]
      },
      {
        id: 'empiricism',
        title: 'III — Empiricism (Locke, Berkeley, Hume)',
        goal: 'Understand the empiricist tradition that awakens Kant from his "dogmatic slumber".',
        thinkers: [
          {
            thinkerId: 'hume',
            thinkerName: 'David Hume',
            works: [
              {
                title: 'An Enquiry Concerning Human Understanding',
                keyConcepts: ['Impressions and ideas', 'The problem of causation', 'Skepticism'],
                connectionToTarget: 'Hume awakens Kant from "dogmatic slumber"; Kant responds to Hume\'s skepticism',
                readingOrder: 5
              }
            ],
            concepts: ['Empiricism', 'Skepticism'],
            connectionToTarget: 'Hume\'s skepticism about causation motivates Kant\'s critical turn'
          }
        ]
      },
      {
        id: 'kant_critical',
        title: 'IV — Kant\'s Critical Philosophy',
        goal: 'Read Kant\'s major works with the full tradition in mind.',
        thinkers: [
          {
            thinkerId: 'kant',
            thinkerName: 'Immanuel Kant',
            works: [
              {
                title: 'Critique of Pure Reason',
                keyConcepts: ['Transcendental idealism', 'Categories', 'Phenomena and noumena', 'The transcendental deduction'],
                connectionToTarget: 'The culmination of the reading path',
                readingOrder: 6
              },
              {
                title: 'Groundwork of the Metaphysics of Morals',
                keyConcepts: ['The categorical imperative', 'Moral autonomy', 'The good will'],
                connectionToTarget: 'The culmination of the reading path',
                readingOrder: 7
              },
              {
                title: 'Critique of Practical Reason',
                keyConcepts: ['Moral law', 'Freedom', 'The highest good'],
                connectionToTarget: 'The culmination of the reading path',
                readingOrder: 8
              },
              {
                title: 'Critique of Judgment',
                keyConcepts: ['Aesthetic judgment', 'Teleology', 'The sublime'],
                connectionToTarget: 'The culmination of the reading path',
                readingOrder: 9
              }
            ],
            concepts: ['Transcendental idealism', 'The categorical imperative', 'Aesthetic judgment'],
            connectionToTarget: 'The culmination of the reading path'
          }
        ]
      }
    ],
    readingTips: [
      'Focus on how Kant synthesizes rationalism and empiricism',
      'Pay attention to Kant\'s distinction between a priori and a posteriori knowledge',
      'Understand how Kant\'s "Copernican revolution" transforms philosophy',
      'Track how Kant responds to both rationalist and empiricist challenges'
    ],
    exercises: [
      {
        afterSection: 'empiricism',
        task: 'Explain how Hume\'s problem of causation motivates Kant\'s critical philosophy'
      },
      {
        afterSection: 'kant_critical',
        task: 'Write an essay on how Kant synthesizes rationalism and empiricism in the Critique of Pure Reason'
      }
    ]
  },
  'plotinus': {
    targetThinker: 'plotinus',
    targetThinkerName: 'Plotinus',
    description: 'From Plato to Plotinus — a full reading path focused on understanding Neoplatonism and the development from Platonic Forms to the One',
    sections: [
      {
        id: 'plato_foundations',
        title: 'I — Platonic Foundations',
        goal: 'Understand the Theory of Forms, the Good, and the structure of reality that Plotinus will transform.',
        thinkers: [
          {
            thinkerId: 'plato',
            thinkerName: 'Plato',
            works: [
              {
                title: 'Republic (Books VI-VII)',
                keyConcepts: ['Theory of Forms', 'The Form of the Good', 'The divided line', 'The sun analogy'],
                connectionToTarget: 'Plotinus transforms Plato\'s Forms into the intelligible realm and the Good into the One',
                readingOrder: 1
              },
              {
                title: 'Phaedo',
                keyConcepts: ['Immortality of the soul', 'Recollection', 'The soul\'s ascent'],
                connectionToTarget: 'Plotinus develops the soul\'s ascent to the One from Plato\'s account',
                readingOrder: 2
              },
              {
                title: 'Phaedrus',
                keyConcepts: ['The soul\'s wings', 'The vision of Forms', 'Eros and the beautiful'],
                connectionToTarget: 'Plotinus develops the soul\'s ascent and vision of the intelligible from Phaedrus',
                readingOrder: 3
              },
              {
                title: 'Symposium',
                keyConcepts: ['Eros as ascent', 'The ladder of love', 'The vision of the beautiful'],
                connectionToTarget: 'Plotinus transforms the ladder of love into the ascent to the One',
                readingOrder: 4
              },
              {
                title: 'Timaeus',
                keyConcepts: ['The Demiurge', 'World-Soul', 'The ordering of the cosmos'],
                connectionToTarget: 'Plotinus develops the World-Soul and cosmic order from Timaeus',
                readingOrder: 5
              },
              {
                title: 'Parmenides',
                keyConcepts: ['The One', 'Problems with Forms', 'The relationship between One and Many'],
                connectionToTarget: 'Plotinus\'s One responds to the problems raised in Parmenides',
                readingOrder: 6
              }
            ],
            concepts: ['Theory of Forms', 'The Form of the Good', 'The One', 'The soul\'s ascent'],
            connectionToTarget: 'Plotinus transforms Plato\'s Forms into the intelligible realm (Nous) and the Good into the One. The soul\'s ascent to the One develops from Plato\'s account of the soul\'s ascent to Forms.'
          }
        ]
      },
      {
        id: 'aristotle_development',
        title: 'II — Aristotelian Developments',
        goal: 'Understand how Aristotle develops and critiques Plato, providing concepts Plotinus will synthesize.',
        thinkers: [
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'Metaphysics (Books VII-IX, XII)',
                keyConcepts: ['Substance', 'Actuality and potentiality', 'The unmoved mover', 'God as thought thinking itself'],
                connectionToTarget: 'Plotinus synthesizes Aristotle\'s unmoved mover with Plato\'s One',
                readingOrder: 7
              },
              {
                title: 'On the Soul (De Anima)',
                keyConcepts: ['The soul as form', 'The intellect (nous)', 'Active and passive intellect'],
                connectionToTarget: 'Plotinus develops Nous (Intellect) from Aristotle\'s account of the intellect',
                readingOrder: 8
              }
            ],
            concepts: ['The unmoved mover', 'Nous (Intellect)', 'Actuality and potentiality'],
            connectionToTarget: 'Plotinus synthesizes Aristotle\'s unmoved mover (God as thought thinking itself) with Plato\'s One, and develops Nous from Aristotle\'s account of the intellect.'
          }
        ]
      },
      {
        id: 'middle_platonism',
        title: 'III — Middle Platonism and Predecessors',
        goal: 'Understand the developments between Plato and Plotinus that prepare for Neoplatonism.',
        thinkers: [
          {
            thinkerId: 'plato',
            thinkerName: 'Middle Platonists (via secondary sources)',
            works: [
              {
                title: 'Plutarch: On the E at Delphi',
                keyConcepts: ['The One as first principle', 'The relationship between One and Many'],
                connectionToTarget: 'Middle Platonism develops the One as first principle, preparing for Plotinus',
                readingOrder: 9
              },
              {
                title: 'Alcinous: Handbook of Platonism',
                keyConcepts: ['The hierarchy of being', 'The One, Intellect, Soul'],
                connectionToTarget: 'Alcinous develops the three hypostases that Plotinus will systematize',
                readingOrder: 10
              }
            ],
            concepts: ['The One as first principle', 'The three hypostases'],
            connectionToTarget: 'Middle Platonism develops the One as first principle and the hierarchy of being (One, Intellect, Soul) that Plotinus will systematize into the three hypostases.'
          }
        ]
      },
      {
        id: 'plotinus_primary',
        title: 'IV — Plotinus\'s Enneads',
        goal: 'Read Plotinus with the full Platonic and Aristotelian tradition in mind.',
        thinkers: [
          {
            thinkerId: 'plotinus',
            thinkerName: 'Plotinus',
            works: [
              {
                title: 'Enneads V.1: On the Three Primary Hypostases',
                keyConcepts: ['The One', 'Nous (Intellect)', 'Soul', 'The three hypostases', 'Emanation'],
                connectionToTarget: 'The culmination of the reading path - Plotinus\'s systematic account of the three hypostases',
                readingOrder: 11
              },
              {
                title: 'Enneads VI.9: On the Good or the One',
                keyConcepts: ['The One beyond being', 'The ascent to the One', 'Union with the One'],
                connectionToTarget: 'The culmination of the reading path - Plotinus\'s account of the One and union with it',
                readingOrder: 12
              },
              {
                title: 'Enneads I.6: On Beauty',
                keyConcepts: ['Beauty as participation in the One', 'The ascent through beauty'],
                connectionToTarget: 'The culmination of the reading path - Plotinus\'s account of beauty and ascent',
                readingOrder: 13
              },
              {
                title: 'Enneads IV.8: On the Descent of the Soul',
                keyConcepts: ['The soul\'s descent', 'The soul\'s return', 'The relationship between soul and body'],
                connectionToTarget: 'The culmination of the reading path - Plotinus\'s account of the soul',
                readingOrder: 14
              },
              {
                title: 'Enneads III.8: On Nature and Contemplation',
                keyConcepts: ['Nature as contemplation', 'The hierarchy of contemplation'],
                connectionToTarget: 'The culmination of the reading path - Plotinus\'s account of contemplation and nature',
                readingOrder: 15
              }
            ],
            concepts: ['The One', 'Nous (Intellect)', 'Soul', 'Emanation', 'The three hypostases', 'Union with the One'],
            connectionToTarget: 'The culmination of the reading path - Plotinus\'s systematic Neoplatonism, synthesizing Plato and Aristotle into the three hypostases: the One, Nous, and Soul.'
          }
        ]
      }
    ],
    readingTips: [
      'Focus on how Plotinus transforms Plato\'s Forms into Nous and the Good into the One',
      'Pay attention to how Plotinus synthesizes Plato and Aristotle',
      'Understand the three hypostases: the One (beyond being), Nous (Intellect, the realm of Forms), and Soul',
      'Track how the soul\'s ascent develops from Plato through to Plotinus',
      'Note how Plotinus develops emanation - the One overflows into Nous, Nous into Soul, Soul into the material world'
    ],
    exercises: [
      {
        afterSection: 'aristotle_development',
        task: 'Write an essay on how Plotinus synthesizes Plato\'s One (from Parmenides) with Aristotle\'s unmoved mover'
      },
      {
        afterSection: 'plotinus_primary',
        task: 'Compare Plotinus\'s three hypostases with Plato\'s divided line. How does Plotinus transform and systematize Plato?'
      }
    ]
  },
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
  'marx': {
    targetThinker: 'marx',
    targetThinkerName: 'Karl Marx',
    description: 'From Hegel and political economy to Marx\'s critique of capitalism — understanding historical materialism, alienation, and class struggle',
    sections: [
      {
        id: 'hegel_foundation',
        title: 'I — Hegel: The Foundation Marx Transforms',
        goal: 'Understand Hegel\'s dialectic and philosophy of history, which Marx transforms into historical materialism.',
        thinkers: [
          {
            thinkerId: 'hegel',
            thinkerName: 'G.W.F. Hegel',
            works: [
              {
                title: 'Phenomenology of Spirit',
                keyConcepts: ['Dialectic', 'Master-slave dialectic', 'The development of spirit', 'Alienation'],
                connectionToTarget: 'Marx transforms Hegel\'s idealist dialectic into materialist dialectic',
                readingOrder: 1
              },
              {
                title: 'Science of Logic',
                keyConcepts: ['The dialectical method', 'Contradiction', 'Negation of negation'],
                connectionToTarget: 'Marx uses Hegel\'s dialectical method to analyze capitalism',
                readingOrder: 2
              },
              {
                title: 'Elements of the Philosophy of Right',
                keyConcepts: ['Civil society', 'The state', 'The relationship between individual and society'],
                connectionToTarget: 'Marx critiques Hegel\'s account of the state and civil society',
                readingOrder: 3
              }
            ],
            concepts: ['Dialectic', 'Alienation', 'The development of history'],
            connectionToTarget: 'Marx "stands Hegel on his head" — transforming idealist dialectic into materialist dialectic'
          }
        ]
      },
      {
        id: 'political_economy',
        title: 'II — Classical Political Economy: Smith and Ricardo',
        goal: 'Understand the political economy that Marx critiques and transforms.',
        thinkers: [
          {
            thinkerId: 'smith',
            thinkerName: 'Adam Smith',
            works: [
              {
                title: 'The Wealth of Nations',
                keyConcepts: ['Labor theory of value', 'Division of labor', 'The invisible hand', 'Commodity exchange'],
                connectionToTarget: 'Marx critiques Smith\'s account of value and the market',
                readingOrder: 4
              }
            ],
            concepts: ['Labor theory of value', 'Division of labor', 'Commodity exchange'],
            connectionToTarget: 'Marx develops Smith\'s labor theory of value into his own account'
          },
          {
            thinkerId: 'ricardo',
            thinkerName: 'David Ricardo',
            works: [
              {
                title: 'On the Principles of Political Economy and Taxation',
                keyConcepts: ['Labor theory of value', 'Rent', 'Profit', 'The falling rate of profit'],
                connectionToTarget: 'Marx develops Ricardo\'s labor theory of value and critique of rent',
                readingOrder: 5
              }
            ],
            concepts: ['Labor theory of value', 'Rent', 'Profit'],
            connectionToTarget: 'Marx builds on Ricardo\'s political economy'
          }
        ]
      },
      {
        id: 'marx_early',
        title: 'III — Marx\'s Early Works: The German Ideology and Economic-Philosophic Manuscripts',
        goal: 'Understand Marx\'s early development of historical materialism and critique of alienation.',
        thinkers: [
          {
            thinkerId: 'marx',
            thinkerName: 'Karl Marx',
            works: [
              {
                title: 'Economic and Philosophic Manuscripts of 1844',
                keyConcepts: ['Alienation', 'Alienated labor', 'Private property', 'Communism'],
                connectionToTarget: 'Marx\'s early account of alienation and communism',
                readingOrder: 6
              },
              {
                title: 'The German Ideology',
                keyConcepts: ['Historical materialism', 'Base and superstructure', 'Ideology', 'Class struggle'],
                connectionToTarget: 'Marx\'s first systematic presentation of historical materialism',
                readingOrder: 7
              },
              {
                title: 'Theses on Feuerbach',
                keyConcepts: ['Praxis', 'The relationship between theory and practice', 'The critique of philosophy'],
                connectionToTarget: 'Marx\'s critique of philosophy and emphasis on practice',
                readingOrder: 8
              }
            ],
            concepts: ['Alienation', 'Historical materialism', 'Base and superstructure', 'Ideology'],
            connectionToTarget: 'Marx\'s early works establish the foundation for his mature critique of capitalism'
          }
        ]
      },
      {
        id: 'marx_manifesto',
        title: 'IV — The Communist Manifesto',
        goal: 'Understand Marx\'s political program and analysis of class struggle.',
        thinkers: [
          {
            thinkerId: 'marx',
            thinkerName: 'Karl Marx',
            works: [
              {
                title: 'Communist Manifesto',
                keyConcepts: ['Class struggle', 'Bourgeoisie and proletariat', 'The critique of capitalism', 'Revolution', 'Communism'],
                connectionToTarget: 'Marx\'s political program and analysis of capitalism and class struggle',
                readingOrder: 9
              }
            ],
            concepts: ['Class struggle', 'Bourgeoisie and proletariat', 'Revolution', 'Communism'],
            connectionToTarget: 'The Manifesto presents Marx\'s analysis of capitalism and vision of communism'
          }
        ]
      },
      {
        id: 'marx_capital',
        title: 'V — Capital: The Critique of Political Economy',
        goal: 'Understand Marx\'s systematic critique of capitalism in Capital.',
        thinkers: [
          {
            thinkerId: 'marx',
            thinkerName: 'Karl Marx',
            works: [
              {
                title: 'Capital, Volume I',
                keyConcepts: ['Commodity', 'Use-value and exchange-value', 'Labor theory of value', 'Surplus value', 'Exploitation', 'Commodity fetishism', 'Primitive accumulation'],
                connectionToTarget: 'Marx\'s systematic analysis of the capitalist mode of production',
                readingOrder: 10
              },
              {
                title: 'Capital, Volume II',
                keyConcepts: ['The circulation of capital', 'The reproduction of capital', 'The turnover of capital'],
                connectionToTarget: 'Marx\'s analysis of the circulation and reproduction of capital',
                readingOrder: 11
              },
              {
                title: 'Capital, Volume III',
                keyConcepts: ['The transformation of values into prices', 'The falling rate of profit', 'Crisis theory', 'Rent'],
                connectionToTarget: 'Marx\'s analysis of the contradictions of capitalism and crisis',
                readingOrder: 12
              },
              {
                title: 'Grundrisse',
                keyConcepts: ['The method of political economy', 'The relationship between production and circulation', 'Technology and automation'],
                connectionToTarget: 'Marx\'s notebooks on the foundations of political economy',
                readingOrder: 13
              }
            ],
            concepts: ['Commodity', 'Labor theory of value', 'Surplus value', 'Exploitation', 'Commodity fetishism', 'Crisis theory'],
            connectionToTarget: 'Capital is Marx\'s systematic critique of capitalism'
          }
        ]
      }
    ],
    readingTips: [
      'Read Hegel first — Marx\'s dialectic is a transformation of Hegel\'s',
      'Understand political economy — Marx critiques and develops classical political economy',
      'Track the development of Marx\'s thought — from early works to Capital',
      'Pay attention to the dialectical method — Marx uses it throughout Capital',
      'Understand the labor theory of value — it\'s central to Marx\'s critique',
      'See how Marx analyzes capitalism\'s contradictions — they lead to crisis and transformation'
    ],
    exercises: [
      {
        afterSection: 'hegel_foundation',
        task: 'Compare Hegel\'s idealist dialectic with Marx\'s materialist dialectic. How does Marx "stand Hegel on his head"?'
      },
      {
        afterSection: 'marx_early',
        task: 'Explain Marx\'s concept of alienation. How does it relate to his critique of capitalism?'
      },
      {
        afterSection: 'marx_capital',
        task: 'Explain the labor theory of value and surplus value. How does Marx show that capitalism is exploitative?'
      }
    ]
  },
  'freud': {
    targetThinker: 'freud',
    targetThinkerName: 'Sigmund Freud',
    description: 'From Schopenhauer and Nietzsche to Freud\'s psychoanalysis — understanding the unconscious, repression, and the Oedipus complex',
    sections: [
      {
        id: 'schopenhauer_foundation',
        title: 'I — Schopenhauer: The Will as Unconscious',
        goal: 'Understand Schopenhauer\'s philosophy of the will, which is the philosophical precursor to Freud\'s unconscious.',
        thinkers: [
          {
            thinkerId: 'schopenhauer',
            thinkerName: 'Arthur Schopenhauer',
            works: [
              {
                title: 'The World as Will and Representation',
                keyConcepts: ['The will as thing-in-itself', 'The will as unconscious', 'Repression', 'The conflict between will and representation'],
                connectionToTarget: 'Schopenhauer\'s concept of the will as unconscious force directly influences Freud',
                readingOrder: 1
              }
            ],
            concepts: ['The will', 'The unconscious', 'Repression'],
            connectionToTarget: 'Schopenhauer\'s will is the philosophical precursor to Freud\'s unconscious'
          }
        ]
      },
      {
        id: 'nietzsche',
        title: 'II — Nietzsche: The Unconscious and Drives',
        goal: 'Understand Nietzsche\'s account of the unconscious and drives, which influences Freud.',
        thinkers: [
          {
            thinkerId: 'nietzsche',
            thinkerName: 'Friedrich Nietzsche',
            works: [
              {
                title: 'Beyond Good and Evil',
                keyConcepts: ['The unconscious drives', 'The will to power', 'The critique of consciousness'],
                connectionToTarget: 'Nietzsche\'s account of unconscious drives influences Freud',
                readingOrder: 2
              },
              {
                title: 'On the Genealogy of Morals',
                keyConcepts: ['The genealogy of morality', 'Ressentiment', 'Bad conscience'],
                connectionToTarget: 'Nietzsche\'s genealogical method influences Freud\'s psychoanalysis',
                readingOrder: 3
              }
            ],
            concepts: ['The unconscious', 'Drives', 'The critique of consciousness'],
            connectionToTarget: 'Nietzsche\'s account of the unconscious and drives directly influences Freud'
          }
        ]
      },
      {
        id: 'greek_tragedy',
        title: 'III — Greek Tragedy: The Oedipus Complex',
        goal: 'Understand the Greek tragedy that gives Freud the name for his central concept.',
        thinkers: [
          {
            thinkerId: 'greek_tragedy',
            thinkerName: 'Greek Tragedy',
            works: [
              {
                title: 'Oedipus Rex (Sophocles)',
                keyConcepts: ['The Oedipus complex', 'Unconscious desires', 'The conflict between desire and law'],
                connectionToTarget: 'Freud names the Oedipus complex after this play',
                readingOrder: 4
              }
            ],
            concepts: ['The Oedipus complex', 'Unconscious desires'],
            connectionToTarget: 'The Oedipus myth provides the pattern for Freud\'s account of unconscious desire'
          }
        ]
      },
      {
        id: 'freud_early',
        title: 'IV — Freud\'s Early Works: The Interpretation of Dreams',
        goal: 'Understand Freud\'s first major work and the discovery of the unconscious.',
        thinkers: [
          {
            thinkerId: 'freud',
            thinkerName: 'Sigmund Freud',
            works: [
              {
                title: 'The Interpretation of Dreams',
                keyConcepts: ['The unconscious', 'Dream-work', 'Repression', 'The Oedipus complex', 'Wish-fulfillment'],
                connectionToTarget: 'Freud\'s foundational work, establishing the unconscious and dream interpretation',
                readingOrder: 5
              },
              {
                title: 'The Psychopathology of Everyday Life',
                keyConcepts: ['Parapraxis (slips of the tongue)', 'The unconscious in everyday life'],
                connectionToTarget: 'Freud shows how the unconscious appears in everyday life',
                readingOrder: 6
              }
            ],
            concepts: ['The unconscious', 'Dream-work', 'Repression', 'The Oedipus complex'],
            connectionToTarget: 'Freud\'s early works establish the foundation of psychoanalysis'
          }
        ]
      },
      {
        id: 'freud_sexuality',
        title: 'V — Freud on Sexuality: Three Essays',
        goal: 'Understand Freud\'s theory of sexuality and psychosexual development.',
        thinkers: [
          {
            thinkerId: 'freud',
            thinkerName: 'Sigmund Freud',
            works: [
              {
                title: 'Three Essays on the Theory of Sexuality',
                keyConcepts: ['Libido', 'Psychosexual stages', 'The Oedipus complex', 'Infantile sexuality'],
                connectionToTarget: 'Freud\'s account of sexuality and psychosexual development',
                readingOrder: 7
              }
            ],
            concepts: ['Libido', 'Psychosexual stages', 'Infantile sexuality'],
            connectionToTarget: 'Freud\'s theory of sexuality is central to psychoanalysis'
          }
        ]
      },
      {
        id: 'freud_structural',
        title: 'VI — Freud\'s Structural Model: The Ego and the Id',
        goal: 'Understand Freud\'s transformation from the topographical to the structural model.',
        thinkers: [
          {
            thinkerId: 'freud',
            thinkerName: 'Sigmund Freud',
            works: [
              {
                title: 'The Ego and the Id',
                keyConcepts: ['Id, ego, superego', 'The structural model', 'The pleasure principle and reality principle'],
                connectionToTarget: 'Freud\'s transformation from topographical to structural model',
                readingOrder: 8
              },
              {
                title: 'Beyond the Pleasure Principle',
                keyConcepts: ['Eros and Thanatos', 'The death drive', 'Repetition compulsion'],
                connectionToTarget: 'Freud introduces the death drive as challenge to the pleasure principle',
                readingOrder: 9
              }
            ],
            concepts: ['Id, ego, superego', 'The structural model', 'Eros and Thanatos'],
            connectionToTarget: 'Freud\'s structural model transforms psychoanalysis'
          }
        ]
      },
      {
        id: 'freud_culture',
        title: 'VII — Freud on Culture: Civilization and Its Discontents',
        goal: 'Understand Freud\'s application of psychoanalysis to culture and society.',
        thinkers: [
          {
            thinkerId: 'freud',
            thinkerName: 'Sigmund Freud',
            works: [
              {
                title: 'Totem and Taboo',
                keyConcepts: ['The Oedipus complex', 'The origins of civilization', 'Taboo and totem'],
                connectionToTarget: 'Freud applies the Oedipus complex to the origins of civilization',
                readingOrder: 10
              },
              {
                title: 'Civilization and Its Discontents',
                keyConcepts: ['The conflict between civilization and individual desires', 'Repression', 'The superego', 'The death drive'],
                connectionToTarget: 'Freud\'s analysis of the psychological costs of civilization',
                readingOrder: 11
              },
              {
                title: 'The Future of an Illusion',
                keyConcepts: ['Religion as illusion', 'The critique of religion'],
                connectionToTarget: 'Freud\'s psychoanalytic critique of religion',
                readingOrder: 12
              }
            ],
            concepts: ['Civilization and repression', 'The conflict between individual and society', 'Religion as illusion'],
            connectionToTarget: 'Freud applies psychoanalysis to culture and society'
          }
        ]
      }
    ],
    readingTips: [
      'Read Schopenhauer first — his concept of the will as unconscious is the philosophical precursor to Freud\'s unconscious',
      'Understand Nietzsche — his account of the unconscious and drives directly influences Freud',
      'Track the development of Freud\'s thought — from The Interpretation of Dreams to Civilization and Its Discontents',
      'Pay attention to the Oedipus complex — it\'s central to Freud\'s theory',
      'Understand the structural model — it transforms Freud\'s earlier topographical model',
      'See how Freud applies psychoanalysis to culture — from individual psychology to social analysis'
    ],
    exercises: [
      {
        afterSection: 'schopenhauer_foundation',
        task: 'Compare Schopenhauer\'s concept of the will with Freud\'s unconscious. How are they related?'
      },
      {
        afterSection: 'freud_early',
        task: 'Analyze a dream using Freud\'s method of dream interpretation. What does it reveal about the unconscious?'
      },
      {
        afterSection: 'freud_structural',
        task: 'Explain the structural model (id, ego, superego). How does it differ from the topographical model?'
      }
    ]
  },
  'heidegger': {
    targetThinker: 'heidegger',
    targetThinkerName: 'Martin Heidegger',
    description: 'From the Greeks and Husserl to Heidegger\'s fundamental ontology — understanding Being, Dasein, and the question of Being',
    sections: [
      {
        id: 'greek_foundations',
        title: 'I — Greek Foundations: The Question of Being',
        goal: 'Understand the Greek origins of the question of Being that Heidegger retrieves.',
        thinkers: [
          {
            thinkerId: 'parmenides',
            thinkerName: 'Parmenides',
            works: [
              {
                title: 'On Nature',
                keyConcepts: ['Being', 'The One', 'The relationship between Being and thinking'],
                connectionToTarget: 'Parmenides first raises the question of Being',
                readingOrder: 1
              }
            ],
            concepts: ['Being', 'The One'],
            connectionToTarget: 'Parmenides is the first to raise the question of Being'
          },
          {
            thinkerId: 'plato',
            thinkerName: 'Plato',
            works: [
              {
                title: 'Sophist',
                keyConcepts: ['Being and non-being', 'The interweaving of Forms'],
                connectionToTarget: 'Plato addresses the question of Being and non-being',
                readingOrder: 2
              }
            ],
            concepts: ['Being and non-being'],
            connectionToTarget: 'Plato addresses the question of Being'
          },
          {
            thinkerId: 'aristotle',
            thinkerName: 'Aristotle',
            works: [
              {
                title: 'Metaphysics',
                keyConcepts: ['Being qua being', 'Substance', 'The question of Being'],
                connectionToTarget: 'Aristotle raises the question of Being qua being',
                readingOrder: 3
              }
            ],
            concepts: ['Being qua being', 'Substance'],
            connectionToTarget: 'Aristotle raises the fundamental question of Being'
          }
        ]
      },
      {
        id: 'kant',
        title: 'II — Kant: The Foundation for Fundamental Ontology',
        goal: 'Understand Kant\'s philosophy, which Heidegger transforms into fundamental ontology.',
        thinkers: [
          {
            thinkerId: 'kant',
            thinkerName: 'Immanuel Kant',
            works: [
              {
                title: 'Critique of Pure Reason',
                keyConcepts: ['Transcendental idealism', 'The categories', 'Time and space', 'The schematism'],
                connectionToTarget: 'Heidegger transforms Kant\'s account of time into his account of temporality',
                readingOrder: 4
              }
            ],
            concepts: ['Time', 'The categories', 'Transcendental idealism'],
            connectionToTarget: 'Heidegger transforms Kant\'s account of time into fundamental ontology'
          }
        ]
      },
      {
        id: 'husserl',
        title: 'III — Husserl: Phenomenology',
        goal: 'Understand Husserl\'s phenomenology, which Heidegger transforms into fundamental ontology.',
        thinkers: [
          {
            thinkerId: 'husserl',
            thinkerName: 'Edmund Husserl',
            works: [
              {
                title: 'Logical Investigations',
                keyConcepts: ['Phenomenology', 'Intentionality', 'The phenomenological method'],
                connectionToTarget: 'Heidegger transforms Husserl\'s phenomenology into fundamental ontology',
                readingOrder: 5
              },
              {
                title: 'Ideas: General Introduction to Pure Phenomenology',
                keyConcepts: ['Phenomenological reduction', 'Intentionality', 'The life-world'],
                connectionToTarget: 'Heidegger critiques and transforms Husserl\'s phenomenological method',
                readingOrder: 6
              }
            ],
            concepts: ['Phenomenology', 'Intentionality', 'The phenomenological method'],
            connectionToTarget: 'Heidegger transforms Husserl\'s phenomenology into fundamental ontology'
          }
        ]
      },
      {
        id: 'kierkegaard',
        title: 'IV — Kierkegaard: Existence and Authenticity',
        goal: 'Understand Kierkegaard\'s account of existence, which influences Heidegger\'s account of Dasein.',
        thinkers: [
          {
            thinkerId: 'kierkegaard',
            thinkerName: 'Søren Kierkegaard',
            works: [
              {
                title: 'Fear and Trembling',
                keyConcepts: ['Existence', 'The individual', 'Faith', 'The leap'],
                connectionToTarget: 'Kierkegaard\'s account of existence influences Heidegger\'s account of Dasein',
                readingOrder: 7
              },
              {
                title: 'The Sickness Unto Death',
                keyConcepts: ['Despair', 'The self', 'Authenticity'],
                connectionToTarget: 'Kierkegaard\'s account of the self and authenticity influences Heidegger',
                readingOrder: 8
              }
            ],
            concepts: ['Existence', 'The individual', 'Authenticity'],
            connectionToTarget: 'Kierkegaard\'s account of existence influences Heidegger\'s account of Dasein'
          }
        ]
      },
      {
        id: 'heidegger_being_time',
        title: 'V — Being and Time: Fundamental Ontology',
        goal: 'Understand Heidegger\'s most important work and his account of Dasein and Being.',
        thinkers: [
          {
            thinkerId: 'heidegger',
            thinkerName: 'Martin Heidegger',
            works: [
              {
                title: 'Being and Time',
                keyConcepts: ['The question of Being', 'Dasein', 'Being-in-the-world', 'Care', 'Temporality', 'Authenticity and inauthenticity', 'The they (das Man)', 'Death', 'Resoluteness'],
                connectionToTarget: 'Heidegger\'s most important work, establishing fundamental ontology and the analysis of Dasein',
                readingOrder: 9
              }
            ],
            concepts: ['The question of Being', 'Dasein', 'Being-in-the-world', 'Temporality', 'Authenticity'],
            connectionToTarget: 'Being and Time is Heidegger\'s fundamental ontology'
          }
        ]
      },
      {
        id: 'heidegger_turn',
        title: 'VI — The Turn: From Dasein to Being',
        goal: 'Understand Heidegger\'s turn from the analysis of Dasein to the history of Being.',
        thinkers: [
          {
            thinkerId: 'heidegger',
            thinkerName: 'Martin Heidegger',
            works: [
              {
                title: 'Introduction to Metaphysics',
                keyConcepts: ['The question of Being', 'The history of Being', 'The forgetting of Being'],
                connectionToTarget: 'Heidegger\'s account of the history of Being and the forgetting of Being',
                readingOrder: 10
              },
              {
                title: 'The Question Concerning Technology',
                keyConcepts: ['Enframing (Gestell)', 'The essence of technology', 'The danger and the saving power'],
                connectionToTarget: 'Heidegger\'s analysis of technology and the essence of technology',
                readingOrder: 11
              },
              {
                title: 'The Origin of the Work of Art',
                keyConcepts: ['Art as the happening of truth', 'The work of art', 'Earth and world'],
                connectionToTarget: 'Heidegger\'s account of art as the happening of truth',
                readingOrder: 12
              }
            ],
            concepts: ['The history of Being', 'The forgetting of Being', 'Technology', 'Art as truth'],
            connectionToTarget: 'Heidegger\'s turn to the history of Being'
          }
        ]
      }
    ],
    readingTips: [
      'Read the Greeks first — Heidegger retrieves the question of Being from the Greeks',
      'Understand Husserl — Heidegger transforms Husserl\'s phenomenology into fundamental ontology',
      'Track the development of Heidegger\'s thought — from Being and Time to the turn',
      'Pay attention to the question of Being — it\'s central to all of Heidegger\'s thought',
      'Understand Dasein — it\'s Heidegger\'s way of analyzing Being',
      'See how Heidegger analyzes technology and art — as ways Being happens'
    ],
    exercises: [
      {
        afterSection: 'husserl',
        task: 'Compare Husserl\'s phenomenology with Heidegger\'s fundamental ontology. How does Heidegger transform phenomenology?'
      },
      {
        afterSection: 'heidegger_being_time',
        task: 'Explain Heidegger\'s concept of Dasein. How does it differ from traditional accounts of the subject?'
      },
      {
        afterSection: 'heidegger_turn',
        task: 'Explain Heidegger\'s account of the forgetting of Being. How does it relate to the history of Being?'
      }
    ]
  },
  'descartes_to_kant': {
    targetThinker: 'kant',
    targetThinkerName: 'Immanuel Kant',
    description: 'From Descartes to Kant — a comprehensive reading path to understand Kant\'s "Copernican Revolution" in philosophy',
    sections: [
      {
        id: 'foundations_modern',
        title: 'I — Foundations of Modern Philosophy',
        goal: 'Understand the problems that Kant inherited: the mind-world problem, rationalism vs. empiricism, and the crisis of knowledge.',
        thinkers: [
          {
            thinkerId: 'descartes',
            thinkerName: 'René Descartes',
            works: [
              {
                title: 'Meditations on First Philosophy',
                keyConcepts: ['Methodological doubt', 'Cogito ergo sum', 'Mind-body dualism', 'The foundation of knowledge'],
                connectionToTarget: 'Descartes establishes the modern problem of knowledge that Kant transforms',
                readingOrder: 1
              },
              {
                title: 'Discourse on Method',
                keyConcepts: ['The scientific method', 'Clear and distinct ideas', 'Rationalism'],
                connectionToTarget: 'Kant\'s method responds to Cartesian rationalism',
                readingOrder: 2
              }
            ],
            concepts: ['Rationalism', 'Methodological doubt', 'Mind-body dualism'],
            connectionToTarget: 'Descartes establishes the modern problem of knowledge that Kant\'s "Copernican Revolution" transforms'
          },
          {
            thinkerId: 'spinoza',
            thinkerName: 'Baruch Spinoza',
            works: [
              {
                title: 'Ethics',
                keyConcepts: ['Substance monism', 'God/Nature', 'Determinism', 'Freedom through understanding necessity'],
                connectionToTarget: 'Spinoza\'s monism and determinism challenge Cartesian dualism',
                readingOrder: 3
              }
            ],
            concepts: ['Substance monism', 'Determinism', 'Rationalism'],
            connectionToTarget: 'Spinoza\'s systematic rationalism shows the limits of pure reason'
          },
          {
            thinkerId: 'leibniz',
            thinkerName: 'Gottfried Wilhelm Leibniz',
            works: [
              {
                title: 'Monadology',
                keyConcepts: ['Monads', 'Pre-established harmony', 'The principle of sufficient reason', 'The best of all possible worlds'],
                connectionToTarget: 'Leibniz\'s rationalism and account of space/time influence Kant',
                readingOrder: 4
              }
            ],
            concepts: ['Rationalism', 'Monads', 'Pre-established harmony'],
            connectionToTarget: 'Leibniz\'s rationalism and account of space/time directly influence Kant\'s transcendental idealism'
          }
        ]
      },
      {
        id: 'empiricist_challenge',
        title: 'II — The Empiricist Challenge',
        goal: 'Understand how empiricism challenges rationalism and creates the problems Kant must solve.',
        thinkers: [
          {
            thinkerId: 'locke',
            thinkerName: 'John Locke',
            works: [
              {
                title: 'An Essay Concerning Human Understanding',
                keyConcepts: ['Empiricism', 'Tabula rasa', 'Primary and secondary qualities', 'The limits of knowledge'],
                connectionToTarget: 'Locke\'s empiricism challenges rationalism and raises questions about knowledge',
                readingOrder: 5
              }
            ],
            concepts: ['Empiricism', 'Tabula rasa', 'Primary/secondary qualities'],
            connectionToTarget: 'Locke\'s empiricism challenges rationalism and raises questions about knowledge that Kant addresses'
          },
          {
            thinkerId: 'berkeley',
            thinkerName: 'George Berkeley',
            works: [
              {
                title: 'A Treatise Concerning the Principles of Human Knowledge',
                keyConcepts: ['Immaterialism', 'To be is to be perceived', 'The critique of material substance'],
                connectionToTarget: 'Berkeley\'s idealism shows the problems with empiricism',
                readingOrder: 6
              }
            ],
            concepts: ['Immaterialism', 'Idealism', 'To be is to be perceived'],
            connectionToTarget: 'Berkeley\'s idealism shows the problems with empiricism that Kant addresses'
          },
          {
            thinkerId: 'hume',
            thinkerName: 'David Hume',
            works: [
              {
                title: 'A Treatise of Human Nature',
                keyConcepts: ['The problem of causation', 'The problem of induction', 'Bundle theory of the self', 'Skepticism'],
                connectionToTarget: 'Hume\'s skepticism "wakes Kant from his dogmatic slumber"',
                readingOrder: 7
              },
              {
                title: 'An Enquiry Concerning Human Understanding',
                keyConcepts: ['The limits of human understanding', 'The problem of induction', 'Custom and habit'],
                connectionToTarget: 'Hume\'s skeptical arguments force Kant to develop transcendental idealism',
                readingOrder: 8
              }
            ],
            concepts: ['Skepticism', 'The problem of causation', 'The problem of induction'],
            connectionToTarget: 'Hume\'s skepticism "wakes Kant from his dogmatic slumber" and forces the development of transcendental idealism'
          }
        ]
      },
      {
        id: 'kant_solution',
        title: 'III — Kant\'s Revolutionary Solution',
        goal: 'Understand how Kant\'s "Copernican Revolution" solves the problems of rationalism and empiricism.',
        thinkers: [
          {
            thinkerId: 'kant',
            thinkerName: 'Immanuel Kant',
            works: [
              {
                title: 'Critique of Pure Reason',
                keyConcepts: ['Transcendental idealism', 'Synthetic a priori knowledge', 'The categories', 'The distinction between phenomena and noumena'],
                connectionToTarget: 'Kant\'s revolutionary solution to the problem of knowledge',
                readingOrder: 9
              },
              {
                title: 'Prolegomena to Any Future Metaphysics',
                keyConcepts: ['Transcendental idealism', 'Synthetic a priori', 'The limits of knowledge'],
                connectionToTarget: 'Kant\'s accessible introduction to his critical philosophy',
                readingOrder: 10
              },
              {
                title: 'Critique of Practical Reason',
                keyConcepts: ['Moral autonomy', 'The categorical imperative', 'Freedom', 'The relationship between theoretical and practical reason'],
                connectionToTarget: 'Kant\'s moral philosophy completes his account of reason',
                readingOrder: 11
              },
              {
                title: 'Groundwork of the Metaphysics of Morals',
                keyConcepts: ['The categorical imperative', 'Moral autonomy', 'Duty', 'The universalizability of moral principles'],
                connectionToTarget: 'Kant\'s foundational work on moral philosophy',
                readingOrder: 12
              }
            ],
            concepts: ['Transcendental idealism', 'Synthetic a priori', 'The categorical imperative', 'Moral autonomy'],
            connectionToTarget: 'Kant\'s "Copernican Revolution" transforms philosophy by showing how the mind structures experience'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'conceptual',
        question: 'How does Kant\'s transcendental idealism solve the problems raised by both rationalism and empiricism?',
        keyPoints: ['Synthetic a priori knowledge', 'The mind structures experience', 'The distinction between phenomena and noumena']
      },
      {
        type: 'comparative',
        question: 'Compare and contrast Kant\'s account of space and time with Leibniz\'s and Newton\'s.',
        keyPoints: ['Transcendental idealism', 'Space and time as forms of intuition', 'The relationship between space/time and experience']
      },
      {
        type: 'application',
        question: 'How does the categorical imperative differ from hypothetical imperatives? Give examples.',
        keyPoints: ['Moral autonomy', 'Universalizability', 'The relationship between reason and morality']
      }
    ]
  },
  'feminist_philosophy': {
    targetThinker: 'feminist_philosophy',
    targetThinkerName: 'Feminist Philosophy',
    description: 'From Mary Wollstonecraft to contemporary intersectional feminism — a comprehensive reading path to understand the development of feminist thought',
    sections: [
      {
        id: 'foundations',
        title: 'I — Foundations of Feminist Thought',
        goal: 'Understand the early critiques of women\'s oppression and the philosophical foundations of feminism.',
        thinkers: [
          {
            thinkerId: 'wollstonecraft',
            thinkerName: 'Mary Wollstonecraft',
            works: [
              {
                title: 'A Vindication of the Rights of Woman',
                keyConcepts: ['Women\'s rights', 'Education', 'The relationship between reason and gender', 'The critique of women\'s oppression'],
                connectionToTarget: 'Foundational text establishing the critique of women\'s oppression',
                readingOrder: 1
              }
            ],
            concepts: ['Women\'s rights', 'Education', 'Reason and gender'],
            connectionToTarget: 'Wollstonecraft establishes the foundational critique of women\'s oppression'
          }
        ]
      },
      {
        id: 'existentialist_feminism',
        title: 'II — Existentialist Feminism',
        goal: 'Understand how existentialism was applied to the analysis of women\'s oppression.',
        thinkers: [
          {
            thinkerId: 'beauvoir',
            thinkerName: 'Simone de Beauvoir',
            works: [
              {
                title: 'The Second Sex',
                keyConcepts: ['"One is not born, but rather becomes, a woman"', 'Woman as Other', 'The social construction of gender', 'Women\'s liberation'],
                connectionToTarget: 'Foundational text of modern feminism, applying existentialism to women',
                readingOrder: 2
              }
            ],
            concepts: ['Social construction of gender', 'Woman as Other', 'Existentialist feminism'],
            connectionToTarget: 'Beauvoir establishes modern feminism by applying existentialism to women\'s oppression'
          }
        ]
      },
      {
        id: 'radical_feminism',
        title: 'III — Radical Feminism',
        goal: 'Understand radical feminist critiques of patriarchy, pornography, and sexual violence.',
        thinkers: [
          {
            thinkerId: 'dworkin',
            thinkerName: 'Andrea Dworkin',
            works: [
              {
                title: 'Pornography: Men Possessing Women',
                keyConcepts: ['Pornography as violence', 'Male dominance', 'The subordination of women', 'The critique of patriarchy'],
                connectionToTarget: 'Dworkin establishes radical feminist critique of pornography and male dominance',
                readingOrder: 3
              },
              {
                title: 'Intercourse',
                keyConcepts: ['Heterosexual intercourse as dominance', 'Male power', 'Women\'s subordination', 'The critique of heterosexuality'],
                connectionToTarget: 'Dworkin develops radical critique of heterosexuality as structured by male dominance',
                readingOrder: 4
              }
            ],
            concepts: ['Radical feminism', 'Pornography as violence', 'Male dominance', 'Patriarchy'],
            connectionToTarget: 'Dworkin establishes radical feminist critique of pornography and male dominance'
          }
        ]
      },
      {
        id: 'poststructuralist_feminism',
        title: 'IV — Poststructuralist Feminism',
        goal: 'Understand how poststructuralism transformed feminist theory through the critique of identity and the analysis of power.',
        thinkers: [
          {
            thinkerId: 'butler',
            thinkerName: 'Judith Butler',
            works: [
              {
                title: 'Gender Trouble: Feminism and the Subversion of Identity',
                keyConcepts: ['Gender as performative', 'The critique of identity', 'The social construction of gender', 'The relationship between power and gender'],
                connectionToTarget: 'Butler revolutionizes gender theory by arguing gender is performative',
                readingOrder: 5
              }
            ],
            concepts: ['Gender performativity', 'The critique of identity', 'Social construction'],
            connectionToTarget: 'Butler revolutionizes gender theory by arguing gender is performative, not natural'
          }
        ]
      },
      {
        id: 'intersectional_feminism',
        title: 'V — Intersectional Feminism',
        goal: 'Understand how intersectionality transformed feminism to address race, class, and sexuality alongside gender.',
        thinkers: [
          {
            thinkerId: 'hooks',
            thinkerName: 'bell hooks',
            works: [
              {
                title: 'Ain\'t I a Woman: Black Women and Feminism',
                keyConcepts: ['Intersectionality', 'Race and gender', 'The critique of white feminism', 'Black women\'s experience'],
                connectionToTarget: 'hooks establishes intersectional feminism addressing race and gender',
                readingOrder: 6
              },
              {
                title: 'Feminism is for Everybody',
                keyConcepts: ['Inclusive feminism', 'The critique of elitism', 'Feminism as liberation for all'],
                connectionToTarget: 'hooks develops accessible vision of feminism for everyone',
                readingOrder: 7
              }
            ],
            concepts: ['Intersectionality', 'Race and gender', 'Inclusive feminism'],
            connectionToTarget: 'hooks establishes intersectional feminism addressing race, class, and gender'
          },
          {
            thinkerId: 'lorde',
            thinkerName: 'Audre Lorde',
            works: [
              {
                title: 'Sister Outsider',
                keyConcepts: ['The master\'s tools', 'Intersectionality', 'Lesbian feminism', 'The relationship between different forms of oppression'],
                connectionToTarget: 'Lorde develops intersectional feminism addressing race, gender, and sexuality',
                readingOrder: 8
              }
            ],
            concepts: ['Intersectionality', 'Lesbian feminism', 'The master\'s tools'],
            connectionToTarget: 'Lorde develops intersectional feminism addressing race, gender, and sexuality'
          },
          {
            thinkerId: 'davis',
            thinkerName: 'Angela Davis',
            works: [
              {
                title: 'Women, Race, and Class',
                keyConcepts: ['Intersectionality', 'Race, class, and gender', 'The critique of white feminism', 'Black women\'s history'],
                connectionToTarget: 'Davis develops intersectional analysis of race, class, and gender',
                readingOrder: 9
              }
            ],
            concepts: ['Intersectionality', 'Race, class, and gender', 'Black feminism'],
            connectionToTarget: 'Davis develops intersectional analysis of race, class, and gender'
          },
          {
            thinkerId: 'anzaldua',
            thinkerName: 'Gloria Anzaldúa',
            works: [
              {
                title: 'Borderlands/La Frontera: The New Mestiza',
                keyConcepts: ['Border theory', 'Chicana feminism', 'The new mestiza consciousness', 'Living on the border'],
                connectionToTarget: 'Anzaldúa develops Chicana feminism and border theory',
                readingOrder: 10
              }
            ],
            concepts: ['Border theory', 'Chicana feminism', 'Mestiza consciousness'],
            connectionToTarget: 'Anzaldúa develops Chicana feminism and border theory'
          }
        ]
      },
      {
        id: 'contemporary_feminism',
        title: 'VI — Contemporary Feminist Thought',
        goal: 'Understand contemporary feminist debates and developments.',
        thinkers: [
          {
            thinkerId: 'paglia',
            thinkerName: 'Camille Paglia',
            works: [
              {
                title: 'Sexual Personae: Art and Decadence from Nefertiti to Emily Dickinson',
                keyConcepts: ['Sexual personae', 'The relationship between art and sexuality', 'The critique of academic feminism', 'The power of art'],
                connectionToTarget: 'Paglia develops provocative critique of academic feminism and analysis of art and sexuality',
                readingOrder: 11
              }
            ],
            concepts: ['Sexual personae', 'Art and sexuality', 'Critique of academic feminism'],
            connectionToTarget: 'Paglia develops provocative critique of academic feminism'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'conceptual',
        question: 'How does Beauvoir\'s "one is not born, but rather becomes, a woman" differ from Butler\'s account of gender as performative?',
        keyPoints: ['Social construction', 'Performativity', 'The relationship between biology and culture']
      },
      {
        type: 'comparative',
        question: 'Compare and contrast Wollstonecraft\'s, Beauvoir\'s, and hooks\'s accounts of women\'s oppression.',
        keyPoints: ['Historical development', 'Social construction', 'Intersectionality', 'Race and gender']
      },
      {
        type: 'application',
        question: 'How does intersectionality transform our understanding of feminism? Use examples from hooks, Lorde, Davis, and Anzaldúa.',
        keyPoints: ['Intersectionality', 'Race, class, and gender', 'The critique of white feminism', 'Multiple forms of oppression']
      }
    ]
  },
  'phenomenology': {
    targetThinker: 'phenomenology',
    targetThinkerName: 'Phenomenology',
    description: 'From Brentano to Merleau-Ponty — a comprehensive reading path to understand the development of phenomenological philosophy',
    sections: [
      {
        id: 'foundations',
        title: 'I — Foundations of Phenomenology',
        goal: 'Understand the philosophical foundations that led to phenomenology: Cartesian doubt, Kantian transcendental philosophy, and Brentano\'s psychology.',
        thinkers: [
          {
            thinkerId: 'descartes',
            thinkerName: 'René Descartes',
            works: [
              {
                title: 'Meditations on First Philosophy',
                keyConcepts: ['The method of doubt', 'The cogito', 'The relationship between mind and body', 'The search for certainty'],
                connectionToTarget: 'Cartesian method of doubt provides foundation for phenomenological reduction',
                readingOrder: 1
              }
            ],
            concepts: ['Method of doubt', 'Cogito', 'Mind-body problem'],
            connectionToTarget: 'Cartesian method of doubt provides foundation for phenomenological method'
          },
          {
            thinkerId: 'kant',
            thinkerName: 'Immanuel Kant',
            works: [
              {
                title: 'Critique of Pure Reason',
                keyConcepts: ['Transcendental philosophy', 'The conditions of possibility of experience', 'The relationship between intuition and concept'],
                connectionToTarget: 'Kantian transcendental philosophy provides framework for phenomenological investigation',
                readingOrder: 2
              }
            ],
            concepts: ['Transcendental philosophy', 'Conditions of possibility', 'Intuition and concept'],
            connectionToTarget: 'Kantian transcendental philosophy provides framework for phenomenology'
          },
          {
            thinkerId: 'brentano',
            thinkerName: 'Franz Brentano',
            works: [
              {
                title: 'Psychology from an Empirical Standpoint',
                keyConcepts: ['Intentionality', 'The relationship between consciousness and object', 'Descriptive psychology'],
                connectionToTarget: 'Brentano\'s account of intentionality is the foundation of phenomenology',
                readingOrder: 3
              }
            ],
            concepts: ['Intentionality', 'Consciousness', 'Descriptive psychology'],
            connectionToTarget: 'Brentano\'s account of intentionality is the foundation of phenomenology'
          }
        ]
      },
      {
        id: 'husserl',
        title: 'II — Husserl and the Founding of Phenomenology',
        goal: 'Understand Husserl\'s development of phenomenology as a rigorous science of consciousness.',
        thinkers: [
          {
            thinkerId: 'husserl',
            thinkerName: 'Edmund Husserl',
            works: [
              {
                title: 'Logical Investigations',
                keyConcepts: ['Intentionality', 'Phenomenological method', 'The critique of psychologism', 'The objectivity of logic'],
                connectionToTarget: 'Husserl establishes phenomenology as a rigorous science of consciousness',
                readingOrder: 4
              },
              {
                title: 'Ideas Pertaining to a Pure Phenomenology',
                keyConcepts: ['The phenomenological reduction', 'The lifeworld', 'The relationship between consciousness and world'],
                connectionToTarget: 'Husserl develops the phenomenological reduction and the concept of the lifeworld',
                readingOrder: 5
              }
            ],
            concepts: ['Phenomenological reduction', 'Intentionality', 'Lifeworld'],
            connectionToTarget: 'Husserl establishes phenomenology as a rigorous science of consciousness'
          }
        ]
      },
      {
        id: 'heidegger',
        title: 'III — Heidegger and Existential Phenomenology',
        goal: 'Understand how Heidegger transformed phenomenology through the question of being.',
        thinkers: [
          {
            thinkerId: 'heidegger',
            thinkerName: 'Martin Heidegger',
            works: [
              {
                title: 'Being and Time',
                keyConcepts: ['Being-in-the-world', 'Dasein', 'The relationship between being and time', 'The critique of the subject-object distinction'],
                connectionToTarget: 'Heidegger transforms phenomenology through the question of being',
                readingOrder: 6
              }
            ],
            concepts: ['Being-in-the-world', 'Dasein', 'Being and time'],
            connectionToTarget: 'Heidegger transforms phenomenology through the question of being'
          }
        ]
      },
      {
        id: 'merleau_ponty',
        title: 'IV — Merleau-Ponty and Embodied Phenomenology',
        goal: 'Understand how Merleau-Ponty developed an embodied phenomenology of perception.',
        thinkers: [
          {
            thinkerId: 'merleau_ponty',
            thinkerName: 'Maurice Merleau-Ponty',
            works: [
              {
                title: 'Phenomenology of Perception',
                keyConcepts: ['Embodied perception', 'The relationship between body and world', 'The critique of the subject-object distinction', 'The lived body'],
                connectionToTarget: 'Merleau-Ponty develops an embodied phenomenology of perception',
                readingOrder: 7
              }
            ],
            concepts: ['Embodied perception', 'Lived body', 'Body-world relationship'],
            connectionToTarget: 'Merleau-Ponty develops an embodied phenomenology of perception'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'conceptual',
        question: 'How does Husserl\'s account of intentionality differ from Brentano\'s?',
        keyPoints: ['Intentionality', 'The relationship between consciousness and object', 'Phenomenological method']
      },
      {
        type: 'comparative',
        question: 'Compare and contrast Husserl\'s, Heidegger\'s, and Merleau-Ponty\'s accounts of the relationship between consciousness and world.',
        keyPoints: ['Being-in-the-world', 'Intentionality', 'Embodiment', 'The critique of the subject-object distinction']
      },
      {
        type: 'application',
        question: 'How does Merleau-Ponty\'s account of embodied perception challenge traditional accounts of perception?',
        keyPoints: ['Embodied perception', 'The lived body', 'The relationship between body and world', 'The critique of the subject-object distinction']
      }
    ]
  },
  'pragmatism': {
    targetThinker: 'pragmatism',
    targetThinkerName: 'Pragmatism',
    description: 'From Peirce to Rorty — a comprehensive reading path to understand the development of American pragmatism',
    sections: [
      {
        id: 'foundations',
        title: 'I — Foundations of Pragmatism',
        goal: 'Understand the philosophical foundations that led to pragmatism: Kantian critique, empiricism, and the scientific method.',
        thinkers: [
          {
            thinkerId: 'kant',
            thinkerName: 'Immanuel Kant',
            works: [
              {
                title: 'Critique of Pure Reason',
                keyConcepts: ['The relationship between reason and experience', 'The conditions of possibility of knowledge', 'The critique of metaphysics'],
                connectionToTarget: 'Kantian critique provides framework for pragmatic method',
                readingOrder: 1
              }
            ],
            concepts: ['Transcendental philosophy', 'Critique of metaphysics', 'Reason and experience'],
            connectionToTarget: 'Kantian critique provides framework for pragmatic method'
          },
          {
            thinkerId: 'hume',
            thinkerName: 'David Hume',
            works: [
              {
                title: 'An Enquiry Concerning Human Understanding',
                keyConcepts: ['Empiricism', 'The relationship between experience and knowledge', 'The problem of induction'],
                connectionToTarget: 'Humean empiricism and problem of induction inform pragmatic method',
                readingOrder: 2
              }
            ],
            concepts: ['Empiricism', 'Problem of induction', 'Experience and knowledge'],
            connectionToTarget: 'Humean empiricism and problem of induction inform pragmatic method'
          },
          {
            thinkerId: 'bacon',
            thinkerName: 'Francis Bacon',
            works: [
              {
                title: 'Novum Organum',
                keyConcepts: ['The scientific method', 'Induction', 'The relationship between observation and theory'],
                connectionToTarget: 'Baconian scientific method provides foundation for pragmatic method',
                readingOrder: 3
              }
            ],
            concepts: ['Scientific method', 'Induction', 'Observation and theory'],
            connectionToTarget: 'Baconian scientific method provides foundation for pragmatic method'
          }
        ]
      },
      {
        id: 'peirce',
        title: 'II — Peirce and the Founding of Pragmatism',
        goal: 'Understand Peirce\'s founding of pragmatism and his account of the scientific method.',
        thinkers: [
          {
            thinkerId: 'peirce',
            thinkerName: 'Charles Sanders Peirce',
            works: [
              {
                title: 'The Fixation of Belief',
                keyConcepts: ['Pragmatism', 'The scientific method', 'The fixation of belief', 'The four methods of inquiry'],
                connectionToTarget: 'Peirce establishes pragmatism as a method of inquiry',
                readingOrder: 4
              }
            ],
            concepts: ['Pragmatism', 'Scientific method', 'Fixation of belief'],
            connectionToTarget: 'Peirce establishes pragmatism as a method of inquiry'
          }
        ]
      },
      {
        id: 'james',
        title: 'III — James and the Development of Pragmatism',
        goal: 'Understand how James developed pragmatism and applied it to psychology and religion.',
        thinkers: [
          {
            thinkerId: 'james',
            thinkerName: 'William James',
            works: [
              {
                title: 'The Principles of Psychology',
                keyConcepts: ['Functional psychology', 'The stream of consciousness', 'The relationship between experience and knowledge', 'Adaptation'],
                connectionToTarget: 'James develops functional psychology and applies pragmatism to psychology',
                readingOrder: 5
              },
              {
                title: 'Pragmatism: A New Name for Some Old Ways of Thinking',
                keyConcepts: ['Pragmatism', 'The pragmatic method', 'Truth', 'The relationship between theory and practice'],
                connectionToTarget: 'James develops pragmatism as a philosophical method',
                readingOrder: 6
              }
            ],
            concepts: ['Pragmatism', 'Functional psychology', 'Stream of consciousness'],
            connectionToTarget: 'James develops pragmatism and applies it to psychology and religion'
          }
        ]
      },
      {
        id: 'dewey',
        title: 'IV — Dewey and Naturalistic Pragmatism',
        goal: 'Understand how Dewey developed naturalistic pragmatism and applied it to education and democracy.',
        thinkers: [
          {
            thinkerId: 'dewey',
            thinkerName: 'John Dewey',
            works: [
              {
                title: 'Experience and Nature',
                keyConcepts: ['Naturalistic pragmatism', 'The relationship between experience and nature', 'Continuity', 'Transaction'],
                connectionToTarget: 'Dewey develops naturalistic pragmatism and metaphysics of experience',
                readingOrder: 7
              },
              {
                title: 'Democracy and Education',
                keyConcepts: ['Pragmatic education', 'The relationship between education and democracy', 'Experience and learning'],
                connectionToTarget: 'Dewey applies pragmatism to education and democracy',
                readingOrder: 8
              }
            ],
            concepts: ['Naturalistic pragmatism', 'Experience and nature', 'Education and democracy'],
            connectionToTarget: 'Dewey develops naturalistic pragmatism and applies it to education and democracy'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'conceptual',
        question: 'How does Peirce\'s account of the scientific method differ from James\'s account of pragmatism?',
        keyPoints: ['Scientific method', 'Pragmatic method', 'The fixation of belief', 'Truth']
      },
      {
        type: 'comparative',
        question: 'Compare and contrast Peirce\'s, James\'s, and Dewey\'s accounts of pragmatism.',
        keyPoints: ['Pragmatic method', 'Truth', 'Experience', 'The relationship between theory and practice']
      },
      {
        type: 'application',
        question: 'How does Dewey\'s account of experience and nature challenge traditional accounts of the relationship between subject and object?',
        keyPoints: ['Experience and nature', 'Continuity', 'Transaction', 'The critique of the subject-object distinction']
      }
    ]
  },
  'existentialism': {
    targetThinker: 'existentialism',
    targetThinkerName: 'Existentialism',
    description: 'From Kierkegaard to Camus — a comprehensive reading path to understand the development of existentialist philosophy',
    sections: [
      {
        id: 'foundations',
        title: 'I — Foundations of Existentialism',
        goal: 'Understand the philosophical foundations that led to existentialism: Hegel\'s system, Kierkegaard\'s reaction, and Nietzsche\'s critique.',
        thinkers: [
          {
            thinkerId: 'kierkegaard',
            thinkerName: 'Søren Kierkegaard',
            works: [
              {
                title: 'Fear and Trembling',
                keyConcepts: ['The leap of faith', 'The teleological suspension of the ethical', 'Individual existence', 'The knight of faith'],
                connectionToTarget: 'Kierkegaard establishes existentialism by emphasizing individual existence over abstract systems',
                readingOrder: 1
              },
              {
                title: 'Either/Or',
                keyConcepts: ['The aesthetic stage', 'The ethical stage', 'The religious stage', 'Individual choice'],
                connectionToTarget: 'Kierkegaard develops the stages of existence and the importance of individual choice',
                readingOrder: 2
              }
            ],
            concepts: ['Individual existence', 'The leap of faith', 'Stages of existence'],
            connectionToTarget: 'Kierkegaard establishes existentialism by emphasizing individual existence over abstract systems'
          },
          {
            thinkerId: 'nietzsche',
            thinkerName: 'Friedrich Nietzsche',
            works: [
              {
                title: 'Thus Spoke Zarathustra',
                keyConcepts: ['The Übermensch', 'Eternal recurrence', 'The death of God', 'The affirmation of life'],
                connectionToTarget: 'Nietzsche develops existentialist themes of freedom, creation, and the affirmation of life',
                readingOrder: 3
              }
            ],
            concepts: ['The Übermensch', 'Eternal recurrence', 'The death of God'],
            connectionToTarget: 'Nietzsche develops existentialist themes of freedom and the affirmation of life'
          }
        ]
      },
      {
        id: 'heidegger',
        title: 'II — Heidegger and Existential Phenomenology',
        goal: 'Understand how Heidegger transformed phenomenology through the question of being.',
        thinkers: [
          {
            thinkerId: 'heidegger',
            thinkerName: 'Martin Heidegger',
            works: [
              {
                title: 'Being and Time',
                keyConcepts: ['Dasein', 'Being-in-the-world', 'Authenticity', 'Being-toward-death', 'Care'],
                connectionToTarget: 'Heidegger transforms phenomenology through the question of being',
                readingOrder: 4
              }
            ],
            concepts: ['Dasein', 'Being-in-the-world', 'Authenticity'],
            connectionToTarget: 'Heidegger transforms phenomenology through the question of being'
          }
        ]
      },
      {
        id: 'sartre',
        title: 'III — Sartre and French Existentialism',
        goal: 'Understand how Sartre developed existentialism as a philosophy of freedom and responsibility.',
        thinkers: [
          {
            thinkerId: 'sartre',
            thinkerName: 'Jean-Paul Sartre',
            works: [
              {
                title: 'Being and Nothingness',
                keyConcepts: ['Existence precedes essence', 'Being-for-itself', 'Being-in-itself', 'Freedom', 'Bad faith', 'The look'],
                connectionToTarget: 'Sartre establishes French existentialism as a philosophy of freedom',
                readingOrder: 5
              },
              {
                title: 'Existentialism is a Humanism',
                keyConcepts: ['Existence precedes essence', 'Freedom and responsibility', 'The human condition'],
                connectionToTarget: 'Sartre provides accessible introduction to existentialism',
                readingOrder: 6
              }
            ],
            concepts: ['Existence precedes essence', 'Freedom', 'Bad faith'],
            connectionToTarget: 'Sartre establishes French existentialism as a philosophy of freedom and responsibility'
          }
        ]
      },
      {
        id: 'beauvoir',
        title: 'IV — Beauvoir and Existentialist Feminism',
        goal: 'Understand how Beauvoir applied existentialism to the analysis of women\'s oppression.',
        thinkers: [
          {
            thinkerId: 'beauvoir',
            thinkerName: 'Simone de Beauvoir',
            works: [
              {
                title: 'The Second Sex',
                keyConcepts: ['"One is not born, but rather becomes, a woman"', 'Woman as Other', 'The social construction of gender'],
                connectionToTarget: 'Beauvoir applies existentialism to women\'s oppression',
                readingOrder: 7
              }
            ],
            concepts: ['Woman as Other', 'Social construction of gender', 'Existentialist feminism'],
            connectionToTarget: 'Beauvoir applies existentialism to the analysis of women\'s oppression'
          }
        ]
      },
      {
        id: 'camus',
        title: 'V — Camus and Absurdism',
        goal: 'Understand how Camus developed absurdism as a response to the meaninglessness of existence.',
        thinkers: [
          {
            thinkerId: 'camus',
            thinkerName: 'Albert Camus',
            works: [
              {
                title: 'The Stranger (L\'Étranger)',
                keyConcepts: ['The absurd', 'Alienation', 'The meaninglessness of existence', 'The individual and society'],
                connectionToTarget: 'Camus presents the absurd through literature',
                readingOrder: 8
              },
              {
                title: 'The Myth of Sisyphus',
                keyConcepts: ['The absurd', 'Suicide', 'The meaninglessness of existence', 'Rebellion'],
                connectionToTarget: 'Camus develops absurdism as a philosophical response to meaninglessness',
                readingOrder: 9
              }
            ],
            concepts: ['The absurd', 'Rebellion', 'The meaninglessness of existence'],
            connectionToTarget: 'Camus develops absurdism as a response to the meaninglessness of existence'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'conceptual',
        question: 'How does Sartre\'s "existence precedes essence" differ from Heidegger\'s account of Dasein?',
        keyPoints: ['Existence precedes essence', 'Dasein', 'Being-in-the-world', 'Freedom']
      },
      {
        type: 'comparative',
        question: 'Compare and contrast Kierkegaard\'s, Nietzsche\'s, and Camus\'s responses to the meaninglessness of existence.',
        keyPoints: ['The leap of faith', 'The Übermensch', 'The absurd', 'Rebellion']
      },
      {
        type: 'application',
        question: 'How does Beauvoir\'s account of "woman as Other" apply Sartrean existentialism to women\'s oppression?',
        keyPoints: ['Woman as Other', 'Existence precedes essence', 'Being-for-others', 'The social construction of gender']
      }
    ]
  }
};

// Helper function to get all available reading plans
export function getAllReadingPlans() {
  return Object.keys(readingPlans);
}

// Helper function to get reading plan by target thinker ID
export function getReadingPlanByThinker(thinkerId) {
  return readingPlans[thinkerId] || null;
}


