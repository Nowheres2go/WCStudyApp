// Reading Plans: Group 3 (marx_freud_heidegger)
export const readingPlans = {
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
};
