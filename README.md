This project is a web-based project dashboard designed to allow users to create, manage, and showcase their development projects in a single, organized interface. The application supports full CRUD operations (Create, Read, Update, Delete), enabling users to easily add new projects, modify existing ones, or remove them entirely.

To add a project, users simply enter a title, description, and URL, then submit the form. The information is stored in a Supabase database and immediately displayed as a card within the dashboard. Each project card includes a clickable link that redirects users to the associated GitHub repository, making it ideal for maintaining a personal or academic project portfolio.

The dashboard is designed to be clean, simple, and intuitive, focusing on usability while demonstrating full-stack functionality.

Technology Used:
Next.js (App Router) – React framework used to build and structure the application
React – Component-based UI development
TypeScript – Provides type safety and improved maintainability
Supabase – Backend-as-a-Service used for database storage and CRUD operations
Radix UI – Accessible UI components used to build the interface
Cursor AI – Assisted in establishing UI functionality and connecting the frontend to Supabase
Vercel – Used for deployment and hosting

Installation Instructions:

This is a [Next.js](https://nextjs.org) project bootstrapped with [create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app). ## Getting Started First, run the development server:
bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. You can start editing the page by modifying app/page.tsx. The page auto-updates as you edit the file. This project uses [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel. ## Learn More To learn more about Next.js, take a look at the following resources: - [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API. - [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial. You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome! ## Deploy on Vercel The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js. Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



Live Deployed Application:

https://portfolio-project-dash-git-80cbe6-davidsustachedev-uis-projects.vercel.app

Development Notes & What I Learned:

Through this project, I gained practical experience working with full-stack web development using modern tools. I learned how to implement and manage CRUD operations with Supabase, handle state and dynamic UI updates in React, and structure a scalable Next.js application using the App Router.

I also improved my understanding of integrating third-party UI libraries such as Radix UI and managing environment variables for both local development and deployment. Deploying the project on Vercel helped reinforce best practices for production-ready applications.
