type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Gaurav Kumar | Full Stack Developer",
    fullName: "Gaurav Kumar",
    email: "gamingkohli18@gmail.com",
  },
  hero: {
    name: "Gaurav Kumar",
    p: [
      "Aspiring Full Stack Developer, Java and Python programmer,",
      "and DSA enthusiast building responsive web applications",
    ],
  },
  contact: {
    p: "Let's connect",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "Enter your name",
      },
      email: {
        span: "Your Email",
        placeholder: "Enter your email",
      },
      message: {
        span: "Your Message",
        placeholder: "Write your message here",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I am an aspiring Full Stack Developer with strong knowledge of Java, JavaScript, Python, and Data Structures & Algorithms. I enjoy building responsive and user-friendly web applications using technologies like React, Node.js, Express.js, MongoDB, and MySQL. I am a quick learner, a problem solver, and someone who loves turning ideas into real and useful projects.`,
    },
    experience: {
      p: "My journey so far",
      h2: "Experience & Education.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Achievements.",
    },
    works: {
      p: "My projects",
      h2: "Projects.",
      content: `These projects reflect my skills in full-stack development, frontend design, backend logic, API integration, and problem-solving. Each project represents practical learning and hands-on experience with real development tools and technologies.`,
    },
  },
};
