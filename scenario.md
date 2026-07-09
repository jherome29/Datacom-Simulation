Scenario
You are continuing in your role as a Graduate Developer at Datacom. Your manager has entrusted you with building a "Kudos" system for the internal employee portal. The initial request is simple: "We need a way for people to give kudos to each other." Your job is to take on the role of an AI Architect, using a spec-driven development process to transform this ambiguous idea into a robust feature.

Scenario: You are continuing in your role as a Graduate Developer at Datacom. Your manager has entrusted you with building a "Kudos" system for the internal employee portal. The initial request is simple: "We need a way for people to give kudos to each other." Your job is to take on the role of an AI Architect, using a spec-driven development process to transform this ambiguous idea into a robust feature.

Step 1: Initiate the Specification

In your chosen AI development environment, initiate the process for generating a new feature from a high-level description.
Enter the initial prompt: Create a feature for our internal web app that allows users to give 'kudos' to their colleagues. A user should be able to select another user from a list, write a short message of appreciation, and submit it. There should also be a public feed on the main dashboard where all recently submitted kudos are visible.
Step 2: Review and Refine the Specification

The AI will process your request and generate a formal specification, likely including functional requirements and a technical design.
Your Task (Requirements): The initial request did not consider content moderation. As the architect, you must add this. Edit the generated requirements to add a new user story for an administrator to be able to hide or delete inappropriate kudos messages.
Your Task (Design): Review the proposed database schema. To support the moderation feature, the design needs to be updated. Edit the design document to add a new field to the Kudos table, such as is_visible (boolean, default: true).
Step 3: Approve the Specification and Execute Implementation

Once you have refined the specification to be complete and correct, formally approve it within your development environment.
This approval will trigger the AI agent to begin the implementation phase, following the plan it generated based on your approved spec. Observe as it creates files and writes the code.
Step 4: Commit and Push to Repository

Once the AI has completed the implementation, your feature is complete.
Save the final requirements and design you approved into a single SPECIFICATION.md file.
Initialise a new Git repository, add all the generated files (including your SPECIFICATION.md), and create an initial commit.
Create a new public repository on a platform like GitHub or GitLab and push your local repository to it.
This structured process highlights a fundamental shift in the developer's role. The highest-value work is performed during the specification and review phases. By ensuring the blueprint is correct, you guarantee that the subsequent AI-driven implementation will be successful.
