/*
 * UML Academy course content.
 * The six learning modules follow the topics and terminology in the supplied
 * "Software Modeling – UML" lecture PDF. Examples are teaching examples based
 * on those concepts; they are not quotations from the slides.
 */
window.COURSE = {
  modules: [
    {
      id: 'use-cases', number: '01', title: 'Use Case Diagrams', icon: '◎', level: 'Beginner', duration: '25 min',
      short: 'Describe what a system does from the user’s point of view.',
      overview: 'A use case model describes the services a system provides and the external roles that interact with it. It helps explain system requirements before implementation begins.',
      objectives: ['Identify actors and use cases.', 'Draw a system boundary and communication relationships.', 'Write a use case description with preconditions, flows, and postconditions.', 'Understand alternative flows, include, extend, and specialization.'],
      lessons: [
        { title: 'Actors, use cases, and the system boundary', intro: 'A use case diagram gives a high-level view of the functionality a system offers to people or other systems outside it.', points: [
          'Actor: a role played by a person, organization, device, or external system that interacts with the system. An actor is a role, not a particular individual.',
          'Use case: a goal-oriented service or function the system performs. It is commonly drawn as an oval and named with a verb phrase, such as Place Order.',
          'System boundary: a rectangle labelled with the system name. Use cases are inside it; actors are outside it.',
          'Communication relationship: a line connecting an actor to a use case. It indicates interaction, not the order of steps.'
        ], example: 'In a mail-order system, a Customer can place an order, cancel an order, check order status, and request a catalog. A Shipping Company and a Dispatcher may participate in shipping a product.', diagramTitle: 'Mail-order system — simplified use case model', diagram: `flowchart LR
  customer["Customer"]
  ship["Shipping Company"]
  dispatch["Dispatcher"]
  subgraph SYS["Mail Order System"]
    place((Place Order))
    cancel((Cancel Order))
    status((Check Order Status))
    catalog((Send Catalog))
    shipproduct((Ship Product))
  end
  customer --- place
  customer --- cancel
  customer --- status
  customer --- catalog
  ship --- shipproduct
  dispatch --- shipproduct` , takeaway: 'Actors stay outside the system boundary. The use cases they interact with stay inside it.' },
        { title: 'Describe a use case in text', intro: 'A diagram gives an overview, but a written use case records the steps and conditions in more detail.', points: [
          'Name and ID: give the use case a clear name and unique identifier.',
          'Actors: list the roles involved.',
          'Preconditions: facts that must be true before the use case starts.',
          'Flow of events: the numbered steps of the interaction.',
          'Postconditions: what is true when the use case finishes.'
        ], example: 'Pay VAT (illustrative version of the lecture example)\nPrecondition: It is the end of a business quarter.\n1. The company starts the payment process.\n2. The system calculates the VAT owed.\n3. The system sends an electronic payment to the government.\nPostcondition: The government receives the correct VAT amount.', code: 'Use case: Pay VAT\nID: UC1\nActors: Company, Government\nPrecondition: End of a business quarter\nMain flow:\n  1. Company starts the process.\n  2. System calculates VAT owed.\n  3. System sends an electronic payment.\nPostcondition: Correct VAT amount is received.', takeaway: 'Preconditions describe the starting situation. Postconditions describe the result after completion.' },
        { title: 'Alternative flows, include, extend, and specialization', intro: 'Real interactions do not always follow one straight path. UML use case descriptions can show optional, repeated, or exceptional behavior.', points: [
          'Alternative flow: a different path through a use case. For example, a shopping basket may be empty, so the system displays a message and ends that attempt.',
          'A branch in the normal flow is a conditional step that changes what happens next. An exceptional branch handles an unusual or error situation.',
          '«include»: extracts behavior that is always reused as part of another use case. The including use case depends on the included behavior.',
          '«extend»: adds conditional or optional behavior to a base use case at an extension point. The base use case can be understood without the extension.',
          'Specialization: a general actor or use case is refined into more specific versions. For example, Open File can be specialized into Open File by Typing Name and Open File by Browsing.'
        ], example: 'Open File is the general use case. Open File by Browsing includes Browse for File. Attempt to Open a File That Does Not Exist can extend Open File by Typing Name as an exceptional situation.', diagramTitle: 'Use case relationships — concept map', diagram: `flowchart TB
  open((Open File))
  typing((Open File by Typing Name))
  browsing((Open File by Browsing))
  browse((Browse for File))
  missing((Attempt to Open Missing File))
  open -->|generalizes| typing
  open -->|generalizes| browsing
  browsing -.->|«include»| browse
  missing -.->|«extend»| typing`, takeaway: 'Use «include» for required reused behavior; use «extend» for optional or conditional extra behavior.' }
      ],
      quiz: [
        { q: 'Where are use cases placed in a use case diagram?', options: ['Outside the system boundary', 'Inside the system boundary', 'On the actor symbol', 'Only in a separate table'], answer: 1, explain: 'Use cases are inside the rectangle representing the system. Actors are outside it.' },
        { q: 'What does a precondition describe?', options: ['What must be true before a use case starts', 'The final result', 'A programming language', 'The order of all actors'], answer: 0, explain: 'A precondition is a condition that must hold before the use case begins.' },
        { q: 'Which relationship represents optional or conditional extra behavior?', options: ['«include»', '«extend»', 'Inheritance only', 'Multiplicity'], answer: 1, explain: '«extend» adds optional or conditional behavior to a base use case.' }
      ]
    },
    {
      id: 'packages', number: '02', title: 'Package Diagrams', icon: '▣', level: 'Beginner', duration: '12 min',
      short: 'Organize model elements into logical groups and show dependencies.',
      overview: 'Package diagrams help organize a large model. A package can contain other packages and model elements such as classes. Dependencies show when one package relies on another.',
      objectives: ['Explain why packages are used.', 'Recognize package and dependency notation.', 'Read the direction and impact of a dependency.'],
      lessons: [
        { title: 'Packages: grouping model elements', intro: 'A package is a container used to group related model elements. It helps keep a large software model understandable.', points: [
          'A package can contain classes, interfaces, use cases, or other packages.',
          'Packages can represent layers, subsystems, features, or areas of responsibility.',
          'A package name should communicate the responsibility of the elements inside it.',
          'Grouping does not automatically mean that the grouped classes are tightly coupled; it is primarily an organization mechanism.'
        ], example: 'An address book application might be divided into AddressBookView, AddressBookControl, and AddressBookModel subsystems. Each package groups elements with a related responsibility.', diagramTitle: 'A simple layered package structure', diagram: `flowchart TB
  V["«subsystem» AddressBookView"]
  C["«subsystem» AddressBookControl"]
  M["«subsystem» AddressBookModel"]
  V -.->|uses| C
  C -.->|uses| M
  V -.->|depends on| M`, takeaway: 'Packages make a model easier to navigate by grouping related elements.' },
        { title: 'Dependencies between packages', intro: 'A dependency from package A to package B means that A uses or relies on functionality provided by B.', points: [
          'The arrow points from the dependent client to the supplier it uses.',
          'If package B changes, package A may also need to change because A depends on B.',
          'Dependencies help readers understand the impact of changes and the direction of package relationships.',
          'Avoid unnecessary dependencies because they make parts of a system harder to change independently.'
        ], example: 'If AddressBookControl uses services from AddressBookModel, the control package depends on the model package. A change to a model service may affect the control package.', takeaway: 'Read a dependency arrow as “the package at the tail relies on the package at the arrowhead.”' }
      ],
      quiz: [
        { q: 'What is the main purpose of a package?', options: ['Run the program', 'Group related model elements', 'Store passwords', 'Represent an individual user'], answer: 1, explain: 'Packages logically group model elements such as classes and other packages.' },
        { q: 'If A depends on B, which package may be affected when B changes?', options: ['Only B', 'A', 'Neither package', 'Every package automatically'], answer: 1, explain: 'A relies on B, so changes to B may affect A.' }
      ]
    },
    {
      id: 'classes', number: '03', title: 'Class Diagrams', icon: '▤', level: 'Core concept', duration: '35 min',
      short: 'Model the static structure of a system: classes, data, behavior, and relationships.',
      overview: 'A class diagram describes the classes in a system and the relationships between them. It is a structural view: it does not show the step-by-step messages exchanged during one particular scenario.',
      objectives: ['Read class names, attributes, and operations.', 'Understand associations and multiplicity.', 'Distinguish aggregation from composition.', 'Recognize generalization and interfaces.'],
      lessons: [
        { title: 'Classes, attributes, and operations', intro: 'A class is a description or blueprint for objects that share data and behavior. A UML class box is commonly divided into three compartments.', points: [
          'Top compartment: class name.',
          'Middle compartment: attributes (the data or properties of the class).',
          'Bottom compartment: operations (the behavior or services the class provides).',
          'An operation can show parameters and a return type: operationName(parameterName: Type): ReturnType.',
          'Visibility symbols often include + for public and - for private.'
        ], example: 'A Rectangle class may have private attributes height and width, plus public operations getArea(): int and resize(newHeight: int, newWidth: int): void.', diagramTitle: 'Class diagram notation', diagram: `classDiagram
  class Rectangle {
    -height: int
    -width: int
    +getArea() int
    +resize(newHeight: int, newWidth: int) void
  }`, code: 'class Rectangle {\nprivate:\n    int height;\n    int width;\npublic:\n    int getArea();\n    void resize(int newHeight, int newWidth);\n};', takeaway: 'A class diagram describes structure. It does not, by itself, explain the order in which methods execute.' },
        { title: 'Associations and multiplicity', intro: 'An association shows how instances (objects) of two classes are related or collaborate. Multiplicity tells how many objects may participate at each end.', points: [
          'A plain line represents an association between classes.',
          'Multiplicity is written near an association end. Common forms include 1, 0..1, *, 1..*, and a range such as 0..3.',
          'A label can name the association, such as worksFor. Role names can clarify the part played by each class.',
          'An association can connect a class to itself. This is called a reflexive association.',
          'Associations are bidirectional by default in the lecture material; an arrow can show a restricted navigation direction.'
        ], example: 'If every Employee works for exactly one Company, the Company end can show 1. A company can have many employees, so the Employee end can show *.', diagramTitle: 'Association and multiplicity', diagram: `classDiagram
  Company "1" <-- "*" Employee : employs
  class Company
  class Employee`, takeaway: 'Read multiplicity at the opposite end as the number of objects related to one object at this end.' },
        { title: 'Aggregation and composition', intro: 'Both are part–whole relationships. The difference is whether the part can be shared by more than one whole.', points: [
          'Aggregation is a weaker part–whole relationship. The part may be shared among different wholes. It is shown with a hollow diamond at the whole end.',
          'Composition is a strong form of aggregation. A part belongs to one whole and is not shared with another whole. It is shown with a filled diamond at the whole end.',
          'The lecture examples use Order and Address to illustrate a shared address (aggregation), and Building and Room to illustrate parts created and owned by the building (composition).',
          'In implementation, parts are often represented as attributes or fields of the whole object.'
        ], example: 'Two Order objects may refer to the same Address object. But a Room created as part of a particular Building is treated as belonging to that Building, not shared by another Building.', diagramTitle: 'Aggregation vs composition', diagram: `classDiagram
  Company o-- Address : aggregation example
  Building *-- Room : composition example
  class Company
  class Address
  class Building
  class Room`, takeaway: 'Hollow diamond = aggregation (shareable part). Filled diamond = composition (exclusive part).' },
        { title: 'Generalization and interfaces', intro: 'Generalization describes a more general superclass and more specialized subclasses. An interface describes behavior that different classes agree to provide.', points: [
          'Generalization is commonly implemented using inheritance or extension.',
          'A hollow triangle points toward the superclass. The subclass is connected at the other end.',
          'A generalization set may share a label (discriminator) that explains how specialization is made, such as habitat or typeOfFood.',
          'An interface describes a visible behavior contract. Unrelated classes can implement the same interface.',
          'For example, an Employee and an ATM are different kinds of things, but both may provide the operations defined by a Cashier interface in a model.'
        ], example: 'Animal can be a superclass of AquaticAnimal and LandAnimal. A Carnivore and a Herbivore can be specializations based on type of food.', diagramTitle: 'Generalization and interfaces', diagram: `classDiagram
  Animal <|-- AquaticAnimal
  Animal <|-- LandAnimal
  class Cashier {
    <<interface>>
    +withdraw()
    +deposit()
  }
  Cashier <|.. Employee
  Cashier <|.. ATM`, takeaway: 'Use inheritance for an “is-a” specialization. Use an interface when different classes share a behavior contract.' }
      ],
      quiz: [
        { q: 'Which class compartment contains methods or behaviors?', options: ['Top', 'Middle', 'Bottom', 'Outside the class'], answer: 2, explain: 'The bottom compartment contains operations (methods).' },
        { q: 'What does * usually mean as a multiplicity?', options: ['Exactly one', 'Zero or one', 'Many', 'Exactly two'], answer: 2, explain: '* means many (often zero or more, depending on the model notation convention).' },
        { q: 'Which diamond represents composition?', options: ['Hollow diamond', 'Filled diamond', 'Hollow triangle', 'Dashed arrow'], answer: 1, explain: 'Composition uses a filled diamond at the whole/owner end.' },
        { q: 'What does a hollow triangle point toward in generalization?', options: ['The subclass', 'The superclass', 'An actor', 'A package'], answer: 1, explain: 'The hollow triangle points toward the more general superclass.' }
      ]
    },
    {
      id: 'sequence', number: '04', title: 'Sequence Diagrams', icon: '⇢', level: 'Core concept', duration: '25 min',
      short: 'Show how objects exchange messages over time to complete a scenario.',
      overview: 'A class diagram tells us which classes and relationships exist. A sequence diagram answers a different question: how do participating objects collaborate, in what order, to realize one use case?',
      objectives: ['Identify participants and lifelines.', 'Read messages and activation bars.', 'Model creation, alternatives, optional behavior, and loops.'],
      lessons: [
        { title: 'Participants, lifelines, and messages', intro: 'A sequence diagram shows interactions in chronological order. Time moves from top to bottom.', points: [
          'Participant: an actor, object, or component taking part in the interaction. An object is often written as objectName:ClassName.',
          'Lifeline: a vertical dashed line below a participant. It shows that participant’s presence during the interaction.',
          'Message: a horizontal arrow from one participant to another. The label names the operation or information sent.',
          'Activation bar: a narrow rectangle on a lifeline showing a period when that participant is executing an operation.',
          'A creation message indicates that a new object is created during the interaction.'
        ], example: 'When a student registers for a course, the GUI sends requestToRegister to CourseSection. CourseSection creates a Registration object, updates its registration list, and asks Student to add the course to the schedule.', diagramTitle: 'Course registration interaction', diagram: `sequenceDiagram
  actor Student
  participant GUI
  participant Section as CourseSection
  participant Reg as Registration
  GUI->>Section: requestToRegister(student)
  Section->>Reg: create()
  Section->>Section: addToRegistrationList(Reg)
  Section->>Student: addToSchedule(course)
  Student-->>Section: confirmation`, takeaway: 'Read sequence diagrams from top to bottom. The order of messages is the key information.' },
        { title: 'Alternative and optional interactions', intro: 'A scenario may contain conditions. UML interaction fragments make those conditions visible.', points: [
          'alt: show alternative branches, usually with a condition for each branch. One branch is selected based on the condition.',
          'opt: show an optional interaction that occurs only when its guard condition is true.',
          'A guard is a condition written in square brackets, for example [hasPrerequisite].',
          'The sequence should be consistent with the operations and relationships represented in the class model.'
        ], example: 'Before registering a student, CourseSection can ask Course for prerequisites and ask Student whether the prerequisite course was passed. The registration objects are created only if the prerequisite is satisfied.', diagramTitle: 'Optional registration step', diagram: `sequenceDiagram
  actor Student
  participant Section as CourseSection
  participant Course
  participant Reg as Registration
  Student->>Section: requestToRegister()
  Section->>Course: getPrerequisite()
  opt [prerequisite exists]
    Section->>Student: hasPassedCourse(prerequisite)
  end
  alt [prerequisite satisfied]
    Section->>Reg: create()
    Section-->>Student: registration confirmed
  else [prerequisite missing]
    Section-->>Student: registration rejected
  end`, takeaway: 'Use opt for optional behavior and alt for mutually exclusive alternative flows.' },
        { title: 'Iterative interactions', intro: 'A sequence diagram can also show messages repeated for a collection of items or while a condition remains true.', points: [
          'A loop fragment marks an interaction that can repeat.',
          'Write a loop condition or iteration range in the fragment label.',
          'For example, a Bill may calculate a total by asking each Purchase for its subtotal, and each Purchase may ask its Item for a unit price.',
          'Use a loop when repetition is important to understanding the scenario; do not add it when it makes a simple interaction harder to read.'
        ], example: 'To compute a bill total, repeat the getSubtotal interaction for each purchase. The repeated subtotals are added to produce the total.', diagramTitle: 'Repeated calculation', diagram: `sequenceDiagram
  participant Bill
  participant Purchase
  participant Item
  loop for each purchase
    Bill->>Purchase: getSubtotal()
    Purchase->>Item: getUnitPrice()
    Item-->>Purchase: unit price
    Purchase-->>Bill: subtotal
  end`, takeaway: 'A loop fragment represents repeated messages, not a new kind of participant.' }
      ],
      quiz: [
        { q: 'In a sequence diagram, where does time generally move?', options: ['Bottom to top', 'Top to bottom', 'Left to right only', 'In a circle'], answer: 1, explain: 'Sequence diagrams place earlier interactions higher and later interactions lower.' },
        { q: 'Which fragment represents optional behavior?', options: ['alt', 'opt', 'loop', 'join'], answer: 1, explain: 'The opt fragment runs only when its guard condition is satisfied.' },
        { q: 'What does an activation bar represent?', options: ['Class inheritance', 'An object executing an operation', 'A system boundary', 'A package dependency'], answer: 1, explain: 'The activation bar shows a period of execution on a lifeline.' }
      ]
    },
    {
      id: 'states', number: '05', title: 'State Diagrams', icon: '◉', level: 'Core concept', duration: '22 min',
      short: 'Describe how an object changes state in response to events and conditions.',
      overview: 'A state diagram models the lifecycle of an object or system. It shows the states it can be in and the transitions that move it from one state to another.',
      objectives: ['Recognize initial, ordinary, and final states.', 'Read triggers, guards, and actions on transitions.', 'Explain entry, exit, and doActivity behavior.', 'Model timeouts and conditions.'],
      lessons: [
        { title: 'States and transitions', intro: 'At any point in time, an object or system is in one state. A transition represents a change from one state to another in response to an event.', points: [
          'A state is drawn as a rounded rectangle containing the state name.',
          'The initial state is shown with a filled black circle.',
          'A final state is shown as a circle with an outer ring.',
          'A transition is an arrow between states. It is considered to occur instantaneously in the model.',
          'A state diagram can describe system requirements or the behavior of one class/object at design or implementation level.'
        ], example: 'A simple tic-tac-toe model alternates between XTurn and OTurn. The game can finish in XWin, OWin, or Tie.', diagramTitle: 'Tic-tac-toe state model', diagram: `stateDiagram-v2
  [*] --> XTurn
  XTurn --> OTurn: valid move
  OTurn --> XTurn: valid move
  XTurn --> XWin: X completes line
  OTurn --> OWin: O completes line
  XTurn --> Tie: board full
  OTurn --> Tie: board full
  XWin --> [*]
  OWin --> [*]
  Tie --> [*]`, takeaway: 'A state tells us what condition the object is currently in; a transition tells us how it changes.' },
        { title: 'Triggers, guards, and actions', intro: 'A transition label can describe why the transition happens and what action is performed as a result.', points: [
          'Trigger: the event that causes a transition. It may be a signal, event, condition change, or passage of time.',
          'Guard: a condition that must be true for the transition to occur.',
          'Action: an operation invoked on the object as a result of the transition.',
          'A common label pattern is trigger [guard] / action.',
          'A condition is not the same as a trigger: the trigger starts the evaluation, while the guard decides whether the transition is allowed.'
        ], example: 'A traffic light can move from GreenLight to YellowLight after 25 seconds. The transition is triggered by the timeout. Then it moves to RedLight after another 5 seconds.', diagramTitle: 'Traffic light states', diagram: `stateDiagram-v2
  [*] --> GreenLight
  GreenLight --> YellowLight: after(25s)
  YellowLight --> RedLight: after(5s)
  RedLight --> GreenLight: after(30s)`, takeaway: 'A transition label can contain an event, a guard condition, and an action.' },
        { title: 'Entry, exit, and doActivity behavior', intro: 'A state can define behavior that runs when the state is entered, when it is left, or while the object remains in it.', points: [
          'entry behavior runs whenever the state is entered.',
          'exit behavior runs whenever the state is exited.',
          'doActivity starts after entry behavior completes and continues until it finishes or the state is exited.',
          'These behaviors help model work associated with being in a state, such as playing music while a player is in the MusicPlaying state.'
        ], example: 'A simple music player may enter WaitingForUserInput and display a welcome message. When the user selects a song and presses a button, it enters MusicPlaying and performs the play activity.', diagramTitle: 'State behavior example', diagram: `stateDiagram-v2
  [*] --> WaitingForInput
  WaitingForInput: entry / show welcome
  WaitingForInput: exit / display thanks
  WaitingForInput --> ProposeSelection: user selects song
  ProposeSelection --> MusicPlaying: press button
  MusicPlaying: do / play chosen selection
  MusicPlaying --> WaitingForInput: stop`, takeaway: 'Entry happens on arrival, exit happens on departure, and doActivity runs while the state remains active.' }
      ],
      quiz: [
        { q: 'What does a filled black circle represent?', options: ['Final state', 'Initial state', 'Guard', 'Action'], answer: 1, explain: 'The filled black circle marks the initial state.' },
        { q: 'What must be true for a guarded transition to be taken?', options: ['The guard condition', 'The final state', 'Every other state', 'A package dependency'], answer: 0, explain: 'The guard is a condition that must be true for the transition to occur.' },
        { q: 'When does exit behavior run?', options: ['When a state is entered', 'When a state is exited', 'Only at startup', 'Every time the diagram is opened'], answer: 1, explain: 'Exit behavior executes whenever the state is left.' }
      ]
    },
    {
      id: 'activities', number: '06', title: 'Activity Diagrams', icon: '⑂', level: 'Core concept', duration: '25 min',
      short: 'Model workflows, algorithms, decisions, and concurrent activities.',
      overview: 'An activity diagram is used for process or algorithm modeling. It is especially useful when a workflow contains decisions or activities that can happen concurrently.',
      objectives: ['Identify actions and control flow.', 'Model decisions and merge points.', 'Explain forks, joins, and swimlanes.', 'Model a course registration process.'],
      lessons: [
        { title: 'Activities and control flow', intro: 'An activity diagram shows the flow of work from a starting point to one or more outcomes.', points: [
          'An initial node marks where the workflow starts.',
          'An action node represents a step, such as Receive Registration Request or Check Prerequisites.',
          'An arrow shows the order in which actions can occur.',
          'A decision node chooses a path based on a guard condition, often written in square brackets.',
          'A final node marks completion of the modeled flow.'
        ], example: 'In course registration, a request is received, prerequisites are checked, and the system verifies that the course is not full. Depending on the results, the registration is completed or rejected.', diagramTitle: 'Course registration workflow', diagram: `flowchart TD
  start((Start)) --> request[Receive course registration request]
  request --> prereq{Prerequisites met?}
  prereq -->|Yes| capacity{Course not full?}
  prereq -->|No| reject[Reject request]
  capacity -->|Yes| complete[Complete registration]
  capacity -->|No| reject
  complete --> finish((End))
  reject --> finish`, takeaway: 'Use action nodes for work and decision nodes when the next step depends on a condition.' },
        { title: 'Concurrency: forks, joins, and rendezvous', intro: 'Some processes contain tasks that can happen at the same time. Activity diagrams can model this with synchronization bars.', points: [
          'Fork: one incoming transition and multiple outgoing transitions. It splits execution into concurrent threads.',
          'Join: multiple incoming transitions and one outgoing transition. It waits until all incoming concurrent threads have arrived.',
          'Rendezvous: multiple incoming and multiple outgoing transitions. Once all incoming transitions arrive, the outgoing transitions may occur.',
          'Concurrency means activities can progress independently; it does not simply mean that two actions are drawn side by side.'
        ], example: 'When a registration request arrives, the system may check prerequisites and verify course capacity in parallel. The flow joins before the registration is completed, so both checks must be finished.', diagramTitle: 'Concurrent registration checks', diagram: `flowchart TD
  start((Start)) --> request[Receive request]
  request --> fork{{Fork}}
  fork --> p[Check prerequisites]
  fork --> c[Verify course capacity]
  p --> join{{Join}}
  c --> join
  join --> decision{Both checks pass?}
  decision -->|Yes| done[Complete registration]
  decision -->|No| reject[Reject request]
  done --> end((End))
  reject --> end`, takeaway: 'A fork starts parallel work. A join waits for all parallel branches before continuing.' },
        { title: 'Swimlanes: who performs each activity?', intro: 'A workflow may involve several classes, people, or organizational roles. Swimlanes show which participant is responsible for each activity.', points: [
          'A swimlane is a partition of an activity diagram.',
          'Each lane is assigned to a class, actor, role, or organization.',
          'Activities are placed in the lane of the participant responsible for them.',
          'Swimlanes clarify responsibility, handoffs, and the division of work across a process.'
        ], example: 'In course registration, the Student sends the request. CourseSection checks prerequisites and course capacity, then completes the registration.', diagramTitle: 'Swimlane-style responsibility view', diagram: `flowchart LR
  subgraph Student
    A[Send registration request]
  end
  subgraph CourseSection
    B[Check prerequisites]
    C[Verify course capacity]
    D[Complete registration]
  end
  A --> B --> C --> D`, takeaway: 'Swimlanes answer “who is responsible for this action?”' }
      ],
      quiz: [
        { q: 'What is an activity diagram commonly used for?', options: ['Modeling process or algorithm flow', 'Showing only class attributes', 'Listing database tables', 'Representing network addresses'], answer: 0, explain: 'Activity diagrams are commonly used for process and algorithm modeling.' },
        { q: 'What does a fork do?', options: ['Waits for all branches', 'Splits one flow into concurrent flows', 'Ends the system', 'Names a class'], answer: 1, explain: 'A fork has one incoming transition and multiple outgoing concurrent threads.' },
        { q: 'What do swimlanes show?', options: ['Programming language syntax', 'Responsibility for activities', 'Object memory layout', 'The passage of time'], answer: 1, explain: 'Swimlanes partition activities among the responsible classes or participants.' }
      ]
    }
  ],
  glossary: [
    ['Actor', 'A role played by an external person, organization, device, or system that interacts with the system being modeled.'],
    ['Activity', 'A unit of work or behavior represented in an activity diagram.'],
    ['Aggregation', 'A part–whole association in which parts may be shared among different wholes.'],
    ['Association', 'A relationship showing how objects of two classes are related or collaborate.'],
    ['Attribute', 'A named property or piece of data belonging to a class.'],
    ['Composition', 'A strong part–whole relationship in which a part belongs exclusively to one whole.'],
    ['Dependency', 'A relationship in which one package or element relies on another.'],
    ['Entry behavior', 'Behavior executed whenever a state is entered.'],
    ['Fork', 'An activity-diagram node that splits one incoming flow into multiple concurrent flows.'],
    ['Guard', 'A condition that must be true for a transition or branch to be taken.'],
    ['Interface', 'A specification of visible behavior that implementing objects agree to provide.'],
    ['Join', 'An activity-diagram node that waits for multiple incoming concurrent flows before continuing.'],
    ['Lifeline', 'A vertical dashed line showing a participant’s presence in a sequence diagram.'],
    ['Multiplicity', 'A number or range indicating how many objects may participate in an association.'],
    ['Operation', 'A behavior or service that a class provides; often implemented as a method.'],
    ['Package', 'A container that logically groups model elements.'],
    ['Postcondition', 'A statement describing what is true after a use case completes.'],
    ['Precondition', 'A statement describing what must be true before a use case begins.'],
    ['Sequence diagram', 'An interaction diagram showing messages exchanged by participants in chronological order.'],
    ['State', 'A condition or situation in an object’s lifecycle at a particular time.'],
    ['Swimlane', 'A partition in an activity diagram that assigns activities to a participant or responsibility.'],
    ['Transition', 'A modeled change from one state to another, usually caused by an event.'],
    ['Use case', 'A goal-oriented service or function the system provides to an actor.']
  ],
  playground: {
    'Use Case': `flowchart LR\n  customer["Customer"]\n  subgraph Shop["Online Shop"]\n    browse((Browse Products))\n    order((Place Order))\n    pay((Make Payment))\n  end\n  customer --- browse\n  customer --- order\n  order -.->|«include»| pay`,
    'Package': `flowchart TB\n  UI["«package» User Interface"]\n  Service["«package» Application Services"]\n  Data["«package» Data Access"]\n  UI -.->|depends on| Service\n  Service -.->|depends on| Data`,
    'Class': `classDiagram\n  class Student {\n    -studentId: int\n    -name: String\n    +registerCourse() void\n  }\n  class CourseSection {\n    -sectionCode: String\n    +requestToRegister() bool\n  }\n  Student "1" -- "*" CourseSection : registers for`,
    'Sequence': `sequenceDiagram\n  actor Student\n  participant Portal\n  participant CourseSection\n  Student->>Portal: choose course\n  Portal->>CourseSection: requestToRegister()\n  CourseSection-->>Portal: registration result\n  Portal-->>Student: show result`,
    'State': `stateDiagram-v2\n  [*] --> LoggedOut\n  LoggedOut --> LoggedIn: valid credentials\n  LoggedOut --> LoggedOut: invalid credentials\n  LoggedIn --> LoggedOut: logout\n  LoggedIn --> [*]: close account`,
    'Activity': `flowchart TD\n  start((Start)) --> input[Enter username and password]\n  input --> valid{Credentials valid?}\n  valid -->|Yes| success[Show dashboard]\n  valid -->|No| error[Show error message]\n  error --> input\n  success --> finish((End))`
  }
};
