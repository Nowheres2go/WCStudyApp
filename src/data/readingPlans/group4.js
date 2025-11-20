// Reading Plans: Group 4 (descartes_to_kant_feminist_philosophy_phenomenology)
export const readingPlans = {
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
};
