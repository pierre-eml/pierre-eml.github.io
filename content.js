/* ============================================================
   SITE CONTENT — this is the file to edit.

   Images and other files go in static/ and are referenced from there:
   static/images/me.jpg is written "images/me.jpg".

   Mistakes (unknown option, missing file, duplicate id...) stop the
   build with a message, so a broken page is never published.

   Each entry in `sections` becomes a section of the page, in order.
   The menu is built automatically from the same list.

   Options common to every section:
     type      which block to use (see below)
     id        unique, no spaces; used for the link (#id)
     title     heading of the section
     nav       menu label (optional, defaults to title; false = not in menu)
     subtitle  short line under the heading (optional)
     hidden    true = keep it here but do not show it

   Block types (defined in src/templates/blocks/):
     projects  items: [{ title, description, tags, image, imageAlt, code, demo }]
     text      paragraphs: ["..."], image, imageAlt
     chips     items: ["..."]
     timeline  items: [{ date, title, place, description }]
     links     items: [{ label, url, icon, primary }]

   imageAlt describes the image for Google and screen readers; without
   it, the title is used.

   Optional fields left out or empty ("") are simply not displayed.
   ============================================================ */

export default {
  /* Search results and link previews */
  meta: {
    url: "https://pierre-eml.github.io/",
    title: "Pierre Emmel — Software Developer & Robotics Enthusiast",
    description: "Portfolio of Pierre Emmel, software developer and robotics enthusiast working with Python, C++ and ROS. Discover my projects, skills and how to get in touch.",
    author: "Pierre Emmel",
    image: "images/og-image.png", // 1200 x 630 pixels
    imageAlt: "Pierre Emmel — Software Developer and Robotics Enthusiast",
  },

  /* Top of the page */
  hero: {
    greeting: "Hello, I'm",
    name: "Pierre Emmel",
    rolePrefix: "I'm a",
    roles: ["Robotics Enthusiast", "Software Developer", "Problem Solver", "Lifelong Learner"],
    tagline: "I build things, break things, and learn from both.",
    buttons: [
      { label: "View my projects", url: "#projects", primary: true },
      { label: "Get in touch", url: "#contact" },
    ],
  },

  /* Old addresses to forward, if a page is ever renamed or removed:
     { from: "old-page.html", to: "/#projects" } */
  redirects: [],

  sections: [
    {
      type: "projects",
      id: "projects",
      title: "Projects",
      subtitle: "A few things I've been working on.",
      filter: true, // show buttons to filter projects by tag
      items: [
        {
          title: "Project One",
          description: "Placeholder description for your first project. Describe what it does, the technologies used, and why it matters.",
          tags: ["HTML", "CSS", "JS"],
          image: "", // e.g. "images/project-one.jpg"
          code: "",  // e.g. "https://github.com/pierre-eml/..."
          demo: "",
        },
        {
          title: "Project Two",
          description: "Placeholder description for your second project. Describe what it does, the technologies used, and why it matters.",
          tags: ["Python", "Robotics"],
          image: "",
          code: "",
          demo: "",
        },
        {
          title: "Project Three",
          description: "Placeholder description for your third project. Describe what it does, the technologies used, and why it matters.",
          tags: ["C++", "Embedded"],
          image: "",
          code: "",
          demo: "",
        },
      ],
    },

    {
      type: "text",
      id: "about",
      title: "About Me",
      nav: "About",
      image: "", // e.g. "images/me.jpg"
      imageAlt: "Pierre Emmel",
      paragraphs: [
        "Placeholder text about you. Write a short paragraph introducing yourself — your background, what you're passionate about, and what you're working toward.",
        "Another placeholder paragraph. You can add more details here later: studies, experience, hobbies, or anything else you'd like visitors to know.",
      ],
    },

    {
      type: "timeline",
      id: "experience",
      title: "Experience",
      hidden: true, // fill in the items, then remove this line
      items: [
        {
          date: "Year – Year",
          title: "Position or degree",
          place: "Company or school",
          description: "What you did there.",
        },
      ],
    },

    {
      type: "chips",
      id: "skills",
      title: "Skills",
      subtitle: "Technologies and tools I work with.",
      items: ["Python", "C++", "JavaScript", "HTML", "CSS", "Git", "ROS", "Linux", "SQL", "Docker"],
    },

    {
      type: "links",
      id: "contact",
      title: "Contact",
      subtitle: "Want to work together or just say hi? Find me here:",
      items: [
        { label: "GitHub", url: "https://github.com/pierre-eml", icon: "github" },
        { label: "LinkedIn", url: "https://www.linkedin.com/in/pierre-emmel/", icon: "linkedin" },
        { label: "Email Me", url: "", icon: "email", primary: true }, // e.g. "mailto:you@example.com"
      ],
    },
  ],
};
