# Student Task Tracker · Project 5 generation prompt

**Author and implementation scope** · Tyjah Banks, CSCI4221, Group 3. **AI tool** · OpenAI Codex in ChatGPT.

## 1. Application

Build my Project 2 assignment-management prototype as an Expo React Native app for iOS and Android. A student should be able to enter an assignment after class and find the next deadline between classes. Make the dashboard the first screen. Put my tab entry in `app/(tabs)/index.tsx`. The phone demo should work without an account or a server.

## 2. Product vision from Project 1

> For college students who need a simple way to manage coursework, Student Task Tracker is a web application that organizes assignments, due dates, and completion status in one place. Unlike a paper to-do list, it allows students to update assignments, filter tasks by course or completion status, and view upcoming deadlines. Our goal is to help students stay organized and plan their work.

[Original Project 1 statement](../README.md)

## 3. Project 2 prototypes attached to this prompt

| Author | Screen | What to carry forward |
| --- | --- | --- |
| Tyjah Banks | Dashboard | Navy identity, blue Add action, three counts, combined course/status filters, deadlines and Edit. Stack the desktop rows into cards on a phone. |
| Tyjah Banks | Add assignment | Persistent labels for title, course and due date. Save or cancel. |
| Tyjah Banks | Edit assignment | Prefilled fields, reversible completion, Save, Cancel and confirmed delete. |
| Jordan Dennis | Dashboard | Add New Task, upcoming assignments, due dates and progress. |
| Gregory Hamilton | Tracker | Course and status filters, inline add form, completion and reopen controls. |

![Tyjah’s dashboard](prototypes/dashboard.png)
![Tyjah’s add form](prototypes/add.png)
![Tyjah’s edit form](prototypes/edit.png)
![Jordan’s dashboard](prototypes/jordan-dashboard.png)
![Gregory’s tracker](prototypes/gregory-tracker.png)

## 4. Project 3 features, personas, scenarios and stories

Each row traces one feature to its persona, situation and reason for using the app.

| Contributor / feature | Persona | Scenario | User story |
| --- | --- | --- | --- |
| Tyjah F1 · Add and manage | Maya Robinson, 18, first-year student taking five courses | Maya enters an English essay outline, fixes a missing due date, then changes Oct 22 to Oct 23 when the instructor extends it. | I want to save a title, course and due date so I can track what I need to finish. |
| Tyjah F2 · View and filter | Andre Williams, 22, commuter with a part-time job | With 45 minutes before work, Andre filters for CSCI4221 and To do, picks the earliest task, then clears the filters. | I want to see unfinished work for one course in deadline order so I can use a short study break. |
| Tyjah F3 · Complete and retain | Jasmine Carter, 23, senior balancing applications and classes | Jasmine completes a task, sees it after relaunch and reopens it for revision. | I want my completion status to survive between visits so I can trust the list. |
| Jordan F1 · Create and edit | Maya Brooks, 20, sophomore taking five classes | Maya adds a database assignment with a note and later corrects its deadline. | I want to add a course assignment and due date so I can track upcoming work. |
| Gregory F1 · Manage assignments | Alex Johnson, student working part time | Alex adds a newly assigned task to plan the week. | I want to record the assignment, course and deadline together. |
| Gregory F2 · Track completion | Taylor Smith, first-year student | Taylor completes one assignment and reviews the unfinished list. | I want to mark assignments complete so I can track progress. |
| Gregory F3 · Organize by course | Jordan Lee, student balancing family responsibilities | Jordan filters for one class to decide which unfinished task comes first. | I want to group or filter assignments by course so I can focus on one class. |

Implement my three stories end to end. Keep valid fields when another field fails validation. Allow overdue dates. Sort by due date, then title. Keep summary counts global when filters change. Distinguish an empty tracker from an empty filter result. For Andre, add a small Next up card that opens the earliest matching unfinished task. Let Jasmine reopen work after restarting.

[Tyjah’s full stories](../Project3/README.md) · [Group 3 source records](https://github.com/CSCI4221ASU/Fall26_G3/tree/e519c38f7492d79eda04f572da5b137b8375b850/Project3)

## 5. Project 4 architecture and the mobile implementation

My Project 4 design has three tiers. Nginx serves the web client and routes HTTPS requests to Node/Express. Express validates requests and uses parameterized SQL against private PostgreSQL storage. Docker Compose connects the services on an internal network. A persistent volume holds the database across restarts. The cloud plan includes backups, external secrets, health checks and account-level access controls before a multi-user launch.

The assignment service supports GET/POST on /api/assignments, PATCH/DELETE by ID and GET /api/courses. A course has many assignments. Each assignment has an ID, course foreign key, title, optional description, due date, completion flag and timestamps. Gregory’s architecture also models users, course ownership, and separate assignment, completion and course services. Jordan’s Project 4 folder contains a TBA placeholder.

For this local phone build, use React Native for presentation, TypeScript for validation, ordering and selection, and persistent device storage behind a small data module. Reuse the original task fields and completion rules. Report storage failures. The phone demo covers the single-student workflow. Shared data, accounts and the cloud API belong to the proposed deployment.

[Architecture and component plan](../Project4/architecture.md) · [SQL schema](../Project4/schema.sql) · [Group 3 architecture records](https://github.com/CSCI4221ASU/Fall26_G3/tree/e519c38f7492d79eda04f572da5b137b8375b850/Project4)
