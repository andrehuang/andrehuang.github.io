// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Publications by Haiwen Huang in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Things I&#39;m building alongside research.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-travel",
          title: "travel",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/travel/";
          },
        },{id: "nav-writings",
          title: "writings",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses taught at University of Tübingen.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "post-我与按摩的故事",
        
          title: "我与按摩的故事",
        
        description: "从初中的针灸室，到五道口、苏黎世和佛罗伦萨 — a small personal history of massage, and of learning to accept care.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/html/massage.html";
          
        },
      },{id: "post-the-renaissance-a-world-that-still-had-a-center",
        
          title: "The Renaissance, a World That Still Had a Center",
        
        description: "From the gold mosaics of Palermo to the Annunciations of Florence: rethinking the Renaissance, what separates it from the modern world, and what still ties us to it. English / 中文.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/html/renaissance-a-world-with-a-center.html";
          
        },
      },{id: "post-读-在大理石悬崖上",
        
          title: "读《在大理石悬崖上》",
        
        description: "一份不太信任的阅读笔记 — on Jünger&#39;s Auf den Marmorklippen and the aestheticization of politics.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/html/marmorklippen.html";
          
        },
      },{id: "post-research-with-ai-not-by-ai",
        
          title: 'Research With AI, Not By AI <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "A proposal for how the relationship should actually work.",
        section: "Posts",
        handler: () => {
          
            window.open("https://forhumandignity.substack.com/p/research-with-ai-not-by-ai", "_blank");
          
        },
      },{id: "post-why-i-39-m-moving-into-social-simulation",
        
          title: 'Why I&#39;m Moving into Social Simulation <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "When curiosity alone stopped being enough",
        section: "Posts",
        handler: () => {
          
            window.open("https://substack.com/@forabetterworld/p-189635537", "_blank");
          
        },
      },{id: "news-renovate-is-accepted-to-neurips-2024",
          title: 'RENOVATE is accepted to NeurIPS 2024!',
          description: "",
          section: "News",},{id: "news-i-will-be-starting-an-internship-at-google-zurich-from-july-2025",
          title: 'I will be starting an internship at Google Zurich from July 2025.',
          description: "",
          section: "News",},{id: "news-loftup-is-accepted-to-iccv-2025",
          title: 'LoftUp is accepted to ICCV 2025!',
          description: "",
          section: "News",},{id: "news-loftup-is-selected-as-an-oral-presentation-at-iccv-2025",
          title: 'LoftUp is selected as an oral presentation at ICCV 2025!',
          description: "",
          section: "News",},{id: "news-our-follow-up-work-on-feature-upsampling-for-interactive-segmentation-got-selected-as-an-oral-presentation-at-the-ilr-g-workshop-at-iccv-2025",
          title: 'Our follow-up work on feature upsampling for interactive segmentation got selected as an...',
          description: "",
          section: "News",},{id: "news-i-have-joined-prof-moritz-hardt-s-group-at-the-max-planck-institute-for-intelligent-systems-mpi-is-in-tübingen",
          title: 'I have joined Prof. Moritz Hardt’s group at the Max Planck Institute for...',
          description: "",
          section: "News",},{id: "news-i-successfully-defended-my-phd-at-the-university-of-tübingen-on-july-13",
          title: 'I successfully defended my PhD at the University of Tübingen on July 13!...',
          description: "",
          section: "News",},{id: "projects-researcher-pack",
          title: 'researcher-pack',
          description: "A Claude Code research loop that keeps reading, ideation, experiments, and writing connected through shared plain-text state.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_researcher_pack/";
            },},{id: "projects-social-simulation",
          title: 'social simulation',
          description: "Ongoing research on agent-based social simulation with LLMs. More to come.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_social_simulation/";
            },},{id: "projects-ai-education-minecraft-case-study",
          title: 'AI Education (Minecraft case study)',
          description: "A 3-month project-based course teaching middle schoolers to harness AI through Minecraft — building a PVP arena, an AI teammate bot, and shipping a real mod, without writing a line of code. Living working journal, in Chinese.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_ai_minecraft/";
            },},{id: "projects-oracle-novel-in-planning",
          title: 'Oracle (novel, in planning)',
          description: "A long novel in planning — half-realistic, half-alternate-history. Ancient setting, modern questions. On civilizational encounter and misreading, the fragility of freedom, the political consequences of awakening, and a &quot;tianxia&quot; that has not yet arrived. Living frameworks in Chinese; not even a first draft.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/oracle-novel/";
            },},{id: "projects-translation-of-social-theory-works",
          title: 'Translation of Social Theory Works',
          description: "一个译丛——把缺乏中文译本的社会理论著作，做成带校注的中英对照「校勘本」。当前主题：群体如何成为实体（how an aggregate of individuals becomes an entity）。以 scholarly-translation skill 完成。",
          section: "Projects",handler: () => {
              window.location.href = "/projects/social-theory-translations/";
            },},{id: "projects-my-recipe-book",
          title: 'My Recipe Book',
          description: "我的菜谱。An illustrated home cookbook in Chinese and English, with 66 dishes and 9 kitchen guides. Browse by category or cooking method, scale ingredients and set timers.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_recipe_book/";
            },},{id: "travel-在河南-看见农民",
          title: '在河南，看见农民',
          description: "周口婚礼小记",
          section: "Travel",handler: () => {
              window.location.href = "/travel/henan/";
            },},{id: "travel-塞尔维亚-十字与复活-苦难与重生",
          title: '塞尔维亚：十字与复活，苦难与重生',
          description: "贝尔格莱德游记",
          section: "Travel",handler: () => {
              window.location.href = "/travel/serbia/";
            },},{id: "travel-peaks-to-porticoes",
          title: 'Peaks to Porticoes',
          description: "Nine days down off the Brenner by rail — from alpine meadows at 2,000 m to the porticoes, Renaissance courts, and Byzantine gold of Emilia-Romagna. A planning notebook for June 20–28, 2026.",
          section: "Travel",handler: () => {
              window.location.href = "/travel/peaks-to-porticoes/";
            },},{id: "travel-ferries-to-frescoes",
          title: 'Ferries to Frescoes',
          description: "Sixteen days south by sea and rail, no flights — an overnight ferry to Palermo, a sleeper train that rolls onto a ship at Messina, and a slow climb back north through Florence and over the Alps to Innsbruck. A travel journal from December 4–19, 2026.",
          section: "Travel",handler: () => {
              window.location.href = "/travel/ferries-to-frescoes/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6E%64%72%65%68%75%61%6E%67%30@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=9LJzK7gAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/andrehuang", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/HaiwenHuang_", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
