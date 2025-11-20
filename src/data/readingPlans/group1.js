// Reading Plans: Group 1 (jung_kant_plotinus)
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
};
