/* =====================================================================
   ALL THE TEXT OF THE WEBSITE IS HERE.
   Change the words between the quotes, save, and the page updates.

   - Keep the quotes and the commas.
   - For an apostrophe, type ’ or put the text between "double quotes".
   - Text in [BRACKETS] still needs your real information.
   - Photos: put the file in  src/images/  and write its name, e.g. 'drone.jpg'
   - Videos: put the file in  public/videos/  and write its name, e.g. 'arm.mp4'
   - Colours are in  src/styles/colors.css
   ===================================================================== */

export const site = {
  name: 'Pierre Emmel',
  language: 'en',

  // What Google and LinkedIn show (keep the description under 155 characters)
  title: 'Pierre Emmel, robotics engineer',
  description: 'Robotics master’s student at EPFL. I build robots, break them and fix them. See my projects and what I am building now.',

  email: 'pierre.emmel@epfl.ch',
  linkedin: 'https://www.linkedin.com/in/pierre-emmel/',
  github: 'https://github.com/pierre-eml',

  cv: '',           // put the PDF in  public/  and write its name here, e.g. 'cv-pierre-emmel.pdf'
  portrait: '',     // put the photo in  src/images/  and write its name here
  customDomain: '', // only if you buy a domain, e.g. 'pierre-emmel.ch'
  googleVerification: '', // the code from Google Search Console, if you use it
};

export const opening = {
  titleLines: ['I build robots,', 'break them,', 'fix them.'],

  // The changing text: one sentence per line, as many as you like
  sentences: [
    'I’m an enthusiast.',
    'I’m a robotics student at EPFL.',
    'I’m a builder.',
    'I love making robots move.',
    'I love 3D printing.',
    'I love electronics.',
    'I love programming in C.',
    'I love learning new things.',
    'I love making things fly and don\'t crash :).',
    'I love being crazy',
  ],

  text: 'Follow the drone to see what I made, what I’m building and who I am.',
  button: 'Discover more',
};

export const work = {
  title: 'Work',
  text: 'Finished projects, with the result first.',

  // Copy a whole { ... }, block to add a project. Delete one to remove it.
  projects: [
    {
      address: 'quagga-boat', // the end of the page link: small letters, no spaces
      name: 'QUAGGA BO(A)T',
      result: 'Drone deployed USV for quagga mussel monitoring',
      image: '',
      imageDescription: '[WHAT THE PHOTO SHOWS]',
      video: '',
      // The full story, on the project's own page
      story: [
        { title: 'Description', text: '[WHAT IT IS AND WHAT IT DOES]' },
        { title: 'Results', text: '[WHAT IT ACHIEVED]' },
      ],
      tools: ['[TOOL]', '[TOOL]'],
      link: '', // optional: GitHub, YouTube or report
      linkText: 'See the code',
    },
    {
      address: 'project-2',
      name: '[PROJECT 2]',
      result: '[RESULT, WITH A NUMBER]',
      image: '',
      imageDescription: '[WHAT THE PHOTO SHOWS]',
      video: '',
      story: [
        { title: 'Description', text: '[WHAT IT IS AND WHAT IT DOES]' },
        { title: 'Results', text: '[WHAT IT ACHIEVED]' },
      ],
      tools: ['[TOOL]', '[TOOL]'],
      link: '',
      linkText: 'See the code',
    },
    {
      address: 'project-3',
      name: '[PROJECT 3]',
      result: '[RESULT, WITH A NUMBER]',
      image: '',
      imageDescription: '[WHAT THE PHOTO SHOWS]',
      video: '',
      story: [
        { title: 'Description', text: '[WHAT IT IS AND WHAT IT DOES]' },
        { title: 'Results', text: '[WHAT IT ACHIEVED]' },
      ],
      tools: ['[TOOL]', '[TOOL]'],
      link: '',
      linkText: 'See the code',
    },
  ],
};

export const building = {
  title: 'Currently building',
  text: 'What’s on my desk right now. Some of it doesn’t work yet.',
  experiments: [
    { name: '[EXPERIMENT 1]', goal: '[GOAL]', problem: '[CURRENT PROBLEM]' },
    { name: '[EXPERIMENT 2]', goal: '[GOAL]', problem: '[CURRENT PROBLEM]' },
  ],
};

export const about = {
  title: 'About',
  lines: [
    { label: 'Now', text: 'robotics master’s at EPFL, second year' },
    { label: 'Before', text: '[EXPERIENCE OR STUDIES]' },
    { label: 'Next', text: '[ROLE YOU WANT], from [DATE]' },
    { label: 'Outside the lab', text: '[WHAT YOU LIKE]' },
  ],
  cvButton: 'Download my CV',
};

export const contact = {
  button: 'Get in touch',
  titleLines: ['Your turn.', 'Get in touch.'],
};
