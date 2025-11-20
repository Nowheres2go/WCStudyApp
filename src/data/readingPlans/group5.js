// Reading Plans: Group 5 (pragmatism_existentialism)
export const readingPlans = {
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
